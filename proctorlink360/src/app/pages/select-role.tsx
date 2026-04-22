'use client';
import { useEffect, useState } from "react";
import { auth, db } from "../../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function SelectRole() {
  const [userId, setUserId] = useState("");
  const router = useRouter();

  useEffect(() => {
    onAuthStateChanged(auth, user => {
      if (user) setUserId(user.uid);
      else router.push("/login");
    });
  }, []);

  const chooseRole = async (role: string) => {
    if (!userId) return;
    await setDoc(doc(db, "users", userId), { role });
    router.push(`/dashboard/${role}`);
  };

  return (
    <div className="p-10 text-center">
      <h1 className="text-xl font-bold mb-6">Select Your Role</h1>
      <button onClick={() => chooseRole("proctor")} className="bg-purple-600 text-white px-6 py-2 m-2">I’m a Proctor</button>
      <button onClick={() => chooseRole("proctee")} className="bg-green-600 text-white px-6 py-2 m-2">I’m a Proctee</button>
    </div>
  );
}
