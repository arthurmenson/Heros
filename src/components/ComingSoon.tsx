import React from "react";

const ComingSoon: React.FC = () => {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
        <h1 className="mb-4 text-3xl font-bold text-gray-800">
          🚀 Coming Soon
        </h1>

        <p className="text-gray-600">
          We are working hard to bring you this feature.  
          Stay tuned!
        </p>

        <div className="mt-6">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            In progress
          </span>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
