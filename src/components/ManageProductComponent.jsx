"use client";
import React, { useState } from "react";
import { toast } from "react-hot-toast";
import ButtonComponent from "./ButtonComponent";
import ProductCardComponent from "./ProductCardComponent";
import { createProduct, deleteProduct, editProduct } from "@/services/product.service";
import { useRouter } from "next/navigation";
import ProductModalComponent from "./ProductModalComponent";
import ConfirmModal from "./ConfirmModalComponent";

export default function ManageProductComponent({
  token,
  products,
  categories,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteProductId, setDeleteProductId] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const router = useRouter();
  const handleCreateProduct = async (request) => {
    try {
      const newProduct = await createProduct(token, request);
      setIsModalOpen(false);
      router.refresh();
      toast.success("Product created successfully");
    } catch (error) {
      toast.error("Product failed to create");
      console.error("Create failed:", error);
    }
  };
  const handleEditProduct = async (id, request) => {
    try {
      await editProduct(token, id, request);
      setEditingProduct(null);
      setIsModalOpen(false);
      router.refresh();
      toast.success("Product update successfully");
    } catch (error) {
      toast.error("Product failed to update");
      console.error("Edit failed:", error);
    }
  };
  const handleDeleteClick = (productId) => {
    setDeleteProductId(productId);
    setIsDeleteOpen(true);
  };
  const handleConfirmDelete = async () => {
    try {
      await deleteProduct(token, deleteProductId);
      toast.success("Product deleted successfully");
      setIsDeleteOpen(false);
      setDeleteProductId(null);
      router.refresh();
    } catch (error) {
      toast.error("Delete failed ");
    }
  };

  return (
    <div className="w-full m-auto max-w-7xl py-16 lg:py-20">
      <div className="flex  mb-6">
        <div className="items-center gap-4">
          <h1 className="text-4xl text-black font-bold">Manage products</h1>
          <p>
            Crate, update, and delete products in the demo (local state only)
          </p>
        </div>
        <div className="flex-shrink-0 ml-auto">
          <input
            className=" border-1 rounded-lg p-2 border-gray-300 focus:ring-2 focus:ring-lime-400 focus:outline-none focus:border-lime-400 transition"
            type="text"
            placeholder="Search by product name...."
          />
        </div>
      </div>
      <div className="border border-gray-200 p-8 rounded-lg shadow-sm">
        <div className="flex  mb-6">
          <div className="items-center gap-4">
            <p>Product</p>
          </div>
          <div className="flex-shrink-0 ml-auto">
            <ButtonComponent
              onClick={() => {
                setEditingProduct(null);
                setIsModalOpen(true);
              }}
            >
              + Create product
            </ButtonComponent>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {products ? (
            products.map((item) => (
              <ProductCardComponent
                key={item.productId}
                product={item}
                showActions={true}
                onEdit={(product) => {
                  setEditingProduct(product);
                  setIsModalOpen(true);
                }}
                onDelete={handleDeleteClick}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 py-10">
              No products found.
            </p>
          )}
        </div>
      </div>
      {isModalOpen && (
        <ProductModalComponent
          categories={categories}
          editingProduct={editingProduct}
          onClose={() => {
            setIsModalOpen(false);
            setEditingProduct(null);
          }}
          onSubmit={(request, id) => {
            if (id) {
              handleEditProduct(id, request);
            } else {
              handleCreateProduct(request);
            }
          }}
        />
      )}
      <ConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
