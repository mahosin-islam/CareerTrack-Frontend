import { Navigate, Outlet } from 'react-router';
// মনে করুন আপনার auth-context বা localStorage এ টোকেন আছে
// এখানে আপনার কাস্টম auth হুক ব্যবহার করবেন

export const ProtectedRoute = () => {
  const token = localStorage.getItem('token'); // অথবা আপনার Auth Context থেকে আসা state

  // টোকেন না থাকলে লগইন পেজে পাঠিয়ে দেবে
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // টোকেন থাকলে ভেতরের চাইল্ড পেজগুলো (Dashboard, Applications) দেখাবে
  return <Outlet />;
};