import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getUser } from "../api/getUser";

const VouchersPage = () => {
  const [points, setPoints] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPoints = async () => {
      const userData = await getUser();
      if (userData && userData.rewardPoints) {
        setPoints(userData.rewardPoints);
      }
      setLoading(false);
    };
    fetchPoints();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-6 text-center">
        <h1 className="text-3xl font-bold mb-4 text-green-600">
          My Rewards & Vouchers
        </h1>
        <p className="text-gray-700 mb-8">
          Sell waste to earn eco-points. Redeem them here for exclusive
          discounts!
        </p>
        <div className="bg-white p-8 rounded-lg shadow-md inline-block">
          {loading ? (
            <p>Loading your balance...</p>
          ) : (
            <h2 className="text-xl font-semibold">
              Current Balance:{" "}
              <span className="text-green-500 text-3xl">{points}</span> pts
            </h2>
          )}
        </div>
      </div>
    </>
  );
};

export default VouchersPage;
