import Link from "next/link";
import React from "react";

const loading = () => {
  return (
    <div className="min-h-screen text-8xl  flex justify-center items-center flex-col gap-5">
      <h2 className="animate-spin">
        L <span>ODING</span>
      </h2>
    </div>
  );
};

export default loading;
