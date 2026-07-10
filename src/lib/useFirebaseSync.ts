import React, { useState, useEffect, useRef, useCallback } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, deleteDoc, collection, onSnapshot } from 'firebase/firestore';
import { auth, db, googleProvider, OperationType, handleFirestoreError } from './firebase';
import { TaskItem, ProcessFlow, WeeklyChecklist, FinalChecklist, PilotFlow } from '../types';

export function useFirebaseSync(
  setLocalTasks: React.Dispatch<React.SetStateAction<TaskItem[]>>,
  setLocalFlows: React.Dispatch<React.SetStateAction<ProcessFlow[]>>,
  setLocalWeekly: React.Dispatch<React.SetStateAction<WeeklyChecklist>>,
  setLocalFinal: React.Dispatch<React.SetStateAction<FinalChecklist>>,
  setLocalPilotId: React.Dispatch<React.SetStateAction<string>>,
  setLocalPilotFlow: React.Dispatch<React.SetStateAction<PilotFlow | null>>,
  localTasks: TaskItem[],
  localFlows: ProcessFlow[],
  localWeekly: WeeklyChecklist,
  localFinal: FinalChecklist,
  localPilotId: string,
  localPilotFlow: PilotFlow | null,
  preseededTasks: TaskItem[],
  preseededFlows: ProcessFlow[]
) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  // Use a ref to prevent looping updates from Firestore snapshots
  const isUpdatingFromFirestore = useRef(false);
  const localStateRef = useRef({
    localTasks,
    localFlows,
    localWeekly,
    localFinal,
    localPilotId,
    localPilotFlow,
    preseededTasks,
    preseededFlows,
  });

  useEffect(() => {
    localStateRef.current = {
      localTasks,
      localFlows,
      localWeekly,
      localFinal,
      localPilotId,
      localPilotFlow,
      preseededTasks,
      preseededFlows,
    };
  }, [localTasks, localFlows, localWeekly, localFinal, localPilotId, localPilotFlow, preseededTasks, preseededFlows]);

  // Sign in / Sign out helpers
  const loginWithGoogle = async () => {
    try {
      setSyncing(true);
      setErrorStatus(null);
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      console.error('Login failed:', err);
      setErrorStatus(err.message || 'Error al iniciar sesión');
    } finally {
      setSyncing(false);
    }
  };

  const logout = async () => {
    try {
      setSyncing(true);
      await signOut(auth);
      setUser(null);
      setErrorStatus(null);
    } catch (err: any) {
      console.error('Logout failed:', err);
    } finally {
      setSyncing(false);
    }
  };

  // Initialize and migrate local data to cloud on first login
  const initializeUserDatabase = useCallback(async (currentUser: User) => {
    const {
      localTasks: currentTasks,
      localFlows: currentFlows,
      localWeekly: currentWeekly,
      localFinal: currentFinal,
      localPilotId: currentPilotId,
      localPilotFlow: currentPilotFlow,
      preseededTasks: currentPreseededTasks,
      preseededFlows: currentPreseededFlows,
    } = localStateRef.current;
    setSyncing(true);
    setErrorStatus(null);
    const userDocRef = doc(db, 'users', currentUser.uid);

    try {
      const userSnap = await getDoc(userDocRef);

      if (!userSnap.exists()) {
        console.log('User first time login. Provisioning Firestore with local/preseeded data...');
        // Create user document with current checklists and pilot configuration
        await setDoc(userDocRef, {
          weeklyChecklist: currentWeekly,
          finalChecklist: currentFinal,
          pilotTaskId: currentPilotId,
          pilotFlow: currentPilotFlow
        });

        // Migrate tasks
        const tasksToMigrate = currentTasks.length > 0 ? currentTasks : currentPreseededTasks;
        for (const task of tasksToMigrate) {
          const taskDocRef = doc(db, 'users', currentUser.uid, 'tasks', task.id);
          await setDoc(taskDocRef, task);
        }

        // Migrate flows
        const flowsToMigrate = currentFlows.length > 0 ? currentFlows : currentPreseededFlows;
        for (const flow of flowsToMigrate) {
          // generate ID for matching flow area safely
          const flowId = flow.area.replace(/\s+/g, '_').toLowerCase() || 'general';
          const flowDocRef = doc(db, 'users', currentUser.uid, 'flows', flowId);
          await setDoc(flowDocRef, flow);
        }
      } else {
        console.log('User profile found on Cloud. Syncing existing cloud values...');
      }
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, `users/${currentUser.uid}`);
      } catch (innerError) {
        console.error("Firebase Sync Write Error:", innerError);
      }
    } finally {
      setSyncing(false);
    }
  }, []);

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);

      if (currentUser) await initializeUserDatabase(currentUser);
    });

    return () => unsubscribe();
  }, [initializeUserDatabase]);

  // Subscriptions to Cloud Data when authenticated
  useEffect(() => {
    if (!user) return;

    const uid = user.uid;

    // 1. Subscribe to User Profile
    const userDocRef = doc(db, 'users', uid);
    const unsubUser = onSnapshot(userDocRef, (snap) => {
      if (snap.exists()) {
        isUpdatingFromFirestore.current = true;
        const data = snap.data();
        if (data.weeklyChecklist) setLocalWeekly(data.weeklyChecklist);
        if (data.finalChecklist) setLocalFinal(data.finalChecklist);
        if (data.pilotTaskId !== undefined) setLocalPilotId(data.pilotTaskId);
        if (data.pilotFlow !== undefined) setLocalPilotFlow(data.pilotFlow);
        isUpdatingFromFirestore.current = false;
      }
    }, (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, `users/${uid}`);
      } catch (innerError) {
        console.error("Firebase Sync Read User Error:", innerError);
      }
    });

    // 2. Subscribe to Tasks subcollection
    const tasksCollRef = collection(db, 'users', uid, 'tasks');
    const unsubTasks = onSnapshot(tasksCollRef, (snap) => {
      isUpdatingFromFirestore.current = true;
      const tasksList: TaskItem[] = [];
      snap.forEach((doc) => {
        tasksList.push(doc.data() as TaskItem);
      });
      // Sort tasks by id for consistent UI order
      tasksList.sort((a, b) => a.id.localeCompare(b.id));
      if (tasksList.length > 0) {
        setLocalTasks(tasksList);
      } else {
        // fall back to preseeded if cloud is clean list
        setLocalTasks([]);
      }
      isUpdatingFromFirestore.current = false;
    }, (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, `users/${uid}/tasks`);
      } catch (innerError) {
        console.error("Firebase Sync Read Tasks Error:", innerError);
      }
    });

    // 3. Subscribe to Flows subcollection
    const flowsCollRef = collection(db, 'users', uid, 'flows');
    const unsubFlows = onSnapshot(flowsCollRef, (snap) => {
      isUpdatingFromFirestore.current = true;
      const flowsList: ProcessFlow[] = [];
      snap.forEach((doc) => {
        flowsList.push(doc.data() as ProcessFlow);
      });
      setLocalFlows(flowsList);
      isUpdatingFromFirestore.current = false;
    }, (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, `users/${uid}/flows`);
      } catch (innerError) {
        console.error("Firebase Sync Read Flows Error:", innerError);
      }
    });

    return () => {
      unsubUser();
      unsubTasks();
      unsubFlows();
    };
  }, [
    user,
    setLocalFinal,
    setLocalFlows,
    setLocalPilotFlow,
    setLocalPilotId,
    setLocalTasks,
    setLocalWeekly,
  ]);

  // Mutations wrappers (Cloud write-through)
  const addTask = async (task: TaskItem) => {
    if (!user) return;
    try {
      const taskDocRef = doc(db, 'users', user.uid, 'tasks', task.id);
      await setDoc(taskDocRef, task);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/tasks/${task.id}`);
      } catch (innerError) {
        console.error("Firebase Sync Add Task Error:", innerError);
      }
    }
  };

  const updateTask = async (task: TaskItem) => {
    if (!user) return;
    try {
      const taskDocRef = doc(db, 'users', user.uid, 'tasks', task.id);
      await setDoc(taskDocRef, task);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/tasks/${task.id}`);
      } catch (innerError) {
        console.error("Firebase Sync Update Task Error:", innerError);
      }
    }
  };

  const deleteTask = async (taskId: string) => {
    if (!user) return;
    try {
      const taskDocRef = doc(db, 'users', user.uid, 'tasks', taskId);
      await deleteDoc(taskDocRef);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/tasks/${taskId}`);
      } catch (innerError) {
        console.error("Firebase Sync Delete Task Error:", innerError);
      }
    }
  };

  const saveFlow = async (flow: ProcessFlow) => {
    if (!user) return;
    try {
      const flowId = flow.area.replace(/\s+/g, '_').toLowerCase();
      const flowDocRef = doc(db, 'users', user.uid, 'flows', flowId);
      await setDoc(flowDocRef, flow);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/flows/${flow.area}`);
      } catch (innerError) {
        console.error("Firebase Sync Save Flow Error:", innerError);
      }
    }
  };

  const deleteFlow = async (area: string) => {
    if (!user) return;
    try {
      const flowId = area.replace(/\s+/g, '_').toLowerCase();
      const flowDocRef = doc(db, 'users', user.uid, 'flows', flowId);
      await deleteDoc(flowDocRef);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/flows/${area}`);
      } catch (innerError) {
        console.error("Firebase Sync Delete Flow Error:", innerError);
      }
    }
  };

  const saveWeeklyChecklist = async (updatedWeekly: WeeklyChecklist) => {
    if (!user || isUpdatingFromFirestore.current) return;
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, { weeklyChecklist: updatedWeekly }, { merge: true });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
      } catch (innerError) {
        console.error("Firebase Sync Weekly Checklist Error:", innerError);
      }
    }
  };

  const saveFinalChecklist = async (updatedFinal: FinalChecklist) => {
    if (!user || isUpdatingFromFirestore.current) return;
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, { finalChecklist: updatedFinal }, { merge: true });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
      } catch (innerError) {
        console.error("Firebase Sync Final Checklist Error:", innerError);
      }
    }
  };

  const savePilotTaskAndFlow = async (pilotId: string, pilotData: PilotFlow | null) => {
    if (!user || isUpdatingFromFirestore.current) return;
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, { pilotTaskId: pilotId, pilotFlow: pilotData }, { merge: true });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
      } catch (innerError) {
        console.error("Firebase Sync Pilot Flow Error:", innerError);
      }
    }
  };

  return {
    user,
    authLoading,
    syncing,
    errorStatus,
    loginWithGoogle,
    logout,
    addTask,
    updateTask,
    deleteTask,
    saveFlow,
    deleteFlow,
    saveWeeklyChecklist,
    saveFinalChecklist,
    savePilotTaskAndFlow
  };
}
