import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  orderBy
} from "firebase/firestore";

// Firebase configuration using environment variables
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Check if firebase project ID is configured
const isFirebaseConfigured = !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

let db = null;

if (isFirebaseConfigured) {
  try {
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app);
    console.log("Firebase Firestore successfully initialized!");
  } catch (error) {
    console.error("Error initializing Firebase, falling back to localStorage:", error);
  }
} else {
  console.warn("Firebase credentials missing in environment. Falling back to LocalStorage mode.");
}

// ----------------------------------------------------
// DATABASE CRUD INTERFACE WRAPPER (FALLS BACK TO LOCALSTORAGE)
// ----------------------------------------------------
export const dbOps = {
  /**
   * Fetch all tasks
   */
  async getTasks() {
    if (db) {
      // Firebase Firestore implementation
      try {
        const q = query(collection(db, "tasks"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
      } catch (error) {
        console.error("Firestore getTasks failed, using LocalStorage fallback:", error);
        return this.getLocalTasks();
      }
    } else {
      // LocalStorage implementation
      return this.getLocalTasks();
    }
  },

  /**
   * Add a new task
   */
  async addTask(title) {
    const newTask = {
      title,
      completed: false,
      createdAt: new Date().toISOString()
    };

    if (db) {
      // Firebase Firestore implementation
      try {
        const docRef = await addDoc(collection(db, "tasks"), newTask);
        return { id: docRef.id, ...newTask };
      } catch (error) {
        console.error("Firestore addTask failed, using LocalStorage fallback:", error);
        return this.addLocalTask(newTask);
      }
    } else {
      // LocalStorage implementation
      return this.addLocalTask(newTask);
    }
  },

  /**
   * Update task completion status
   */
  async toggleTask(id, completed) {
    if (db) {
      // Firebase Firestore implementation
      try {
        const taskDoc = doc(db, "tasks", id);
        await updateDoc(taskDoc, { completed });
        return true;
      } catch (error) {
        console.error("Firestore toggleTask failed, using LocalStorage fallback:", error);
        return this.toggleLocalTask(id, completed);
      }
    } else {
      // LocalStorage implementation
      return this.toggleLocalTask(id, completed);
    }
  },

  /**
   * Edit task title name
   */
  async editTask(id, title) {
    if (db) {
      // Firebase Firestore implementation
      try {
        const taskDoc = doc(db, "tasks", id);
        await updateDoc(taskDoc, { title });
        return true;
      } catch (error) {
        console.error("Firestore editTask failed, using LocalStorage fallback:", error);
        return this.editLocalTask(id, title);
      }
    } else {
      // LocalStorage implementation
      return this.editLocalTask(id, title);
    }
  },

  /**
   * Delete a task
   */
  async deleteTask(id) {
    if (db) {
      // Firebase Firestore implementation
      try {
        const taskDoc = doc(db, "tasks", id);
        await deleteDoc(taskDoc);
        return true;
      } catch (error) {
        console.error("Firestore deleteTask failed, using LocalStorage fallback:", error);
        return this.deleteLocalTask(id);
      }
    } else {
      // LocalStorage implementation
      return this.deleteLocalTask(id);
    }
  },

  // ----------------------------------------------------
  // LOCALSTORAGE BACKUP HELPER METHODS
  // ----------------------------------------------------
  getLocalTasks() {
    if (typeof window === "undefined") return [];
    const local = localStorage.getItem("student-todo-tasks");
    return local ? JSON.parse(local) : [];
  },

  addLocalTask(task) {
    if (typeof window === "undefined") return task;
    const tasks = this.getLocalTasks();
    const withId = { id: Math.random().toString(36).substr(2, 9), ...task };
    tasks.unshift(withId); // add to top
    localStorage.setItem("student-todo-tasks", JSON.stringify(tasks));
    return withId;
  },

  toggleLocalTask(id, completed) {
    if (typeof window === "undefined") return false;
    const tasks = this.getLocalTasks();
    const updated = tasks.map(t => t.id === id ? { ...t, completed } : t);
    localStorage.setItem("student-todo-tasks", JSON.stringify(updated));
    return true;
  },

  editLocalTask(id, title) {
    if (typeof window === "undefined") return false;
    const tasks = this.getLocalTasks();
    const updated = tasks.map(t => t.id === id ? { ...t, title } : t);
    localStorage.setItem("student-todo-tasks", JSON.stringify(updated));
    return true;
  },

  deleteLocalTask(id) {
    if (typeof window === "undefined") return false;
    const tasks = this.getLocalTasks();
    const filtered = tasks.filter(t => t.id !== id);
    localStorage.setItem("student-todo-tasks", JSON.stringify(filtered));
    return true;
  },

  // ----------------------------------------------------
  // NOTES CRUD DATABASE & LOCALSTORAGE OPERATIONS
  // ----------------------------------------------------
  async getNotes() {
    if (db) {
      try {
        const q = query(collection(db, "notes"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
      } catch (error) {
        console.error("Firestore getNotes failed, using LocalStorage fallback:", error);
        return this.getLocalNotes();
      }
    } else {
      return this.getLocalNotes();
    }
  },

  async addNote(content, color) {
    const newNote = {
      content,
      color: color || "#fff9db", // default light yellow
      createdAt: new Date().toISOString()
    };

    if (db) {
      try {
        const docRef = await addDoc(collection(db, "notes"), newNote);
        return { id: docRef.id, ...newNote };
      } catch (error) {
        console.error("Firestore addNote failed, using LocalStorage fallback:", error);
        return this.addLocalNote(newNote);
      }
    } else {
      return this.addLocalNote(newNote);
    }
  },

  async deleteNote(id) {
    if (db) {
      try {
        const noteDoc = doc(db, "notes", id);
        await deleteDoc(noteDoc);
        return true;
      } catch (error) {
        console.error("Firestore deleteNote failed, using LocalStorage fallback:", error);
        return this.deleteLocalNote(id);
      }
    } else {
      return this.deleteLocalNote(id);
    }
  },

  getLocalNotes() {
    if (typeof window === "undefined") return [];
    const local = localStorage.getItem("student-todo-notes");
    return local ? JSON.parse(local) : [];
  },

  addLocalNote(note) {
    if (typeof window === "undefined") return note;
    const notes = this.getLocalNotes();
    const withId = { id: Math.random().toString(36).substr(2, 9), ...note };
    notes.unshift(withId);
    localStorage.setItem("student-todo-notes", JSON.stringify(notes));
    return withId;
  },

  deleteLocalNote(id) {
    if (typeof window === "undefined") return false;
    const notes = this.getLocalNotes();
    const filtered = notes.filter(n => n.id !== id);
    localStorage.setItem("student-todo-notes", JSON.stringify(filtered));
    return true;
  }
};
