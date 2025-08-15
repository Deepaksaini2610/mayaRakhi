import React from "react";

const Card = ({ image, title, description, price }) => {
  return (
    <div className="flex flex-col md:grid md:grid-cols-3 md:gap-2 lg:grid lg:grid-cols-4 lg:gap-2 ">
      <div className="max-w-sm w-full bg-white shadow-lg rounded-lg overflow-hidden">
        <img
          className="w-full h-48 object-cover"
          src="https://www.ecraftindia.com/cdn/shop/products/D1422_main_hd_900x.jpg?v=1686575701"
          alt={title}
        />
        <div className="p-6">
          <h3 className="text-2xl font-semibold text-gray-800">Stone Rakhi</h3>
          <p className="mt-2 text-gray-600">Tradition Blessings Purity</p>
          <div className="mt-4">
            <span className="text-xl font-bold text-gray-900">$399</span>
          </div>
        </div>
      </div>
      <div className="max-w-sm w-full bg-white shadow-lg rounded-lg overflow-hidden">
        <img
          className="w-full h-48 object-cover"
          src="https://www.ecraftindia.com/cdn/shop/products/D1422_main_hd_900x.jpg?v=1686575701"
          alt={title}
        />
        <div className="p-6">
          <h3 className="text-2xl font-semibold text-gray-800">Stone Rakhi</h3>
          <p className="mt-2 text-gray-600">Tradition Blessings Purity</p>
          <div className="mt-4">
            <span className="text-xl font-bold text-gray-900">$399</span>
          </div>
        </div>
      </div>
      <div className="max-w-sm w-full bg-white shadow-lg rounded-lg overflow-hidden">
        <img
          className="w-full h-48 object-cover"
          src="https://www.ecraftindia.com/cdn/shop/products/D1422_main_hd_900x.jpg?v=1686575701"
          alt={title}
        />
        <div className="p-6">
          <h3 className="text-2xl font-semibold text-gray-800">Stone Rakhi</h3>
          <p className="mt-2 text-gray-600">Tradition Blessings Purity</p>
          <div className="mt-4">
            <span className="text-xl font-bold text-gray-900">$399</span>
          </div>
        </div>
      </div>
      <div className="max-w-sm w-full bg-white shadow-lg rounded-lg overflow-hidden">
        <img
          className="w-full h-48 object-cover"
          src="https://www.ecraftindia.com/cdn/shop/products/D1422_main_hd_900x.jpg?v=1686575701"
          alt={title}
        />
        <div className="p-6">
          <h3 className="text-2xl font-semibold text-gray-800">Stone Rakhi</h3>
          <p className="mt-2 text-gray-600">Tradition Blessings Purity</p>
          <div className="mt-4">
            <span className="text-xl font-bold text-gray-900">$399</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
