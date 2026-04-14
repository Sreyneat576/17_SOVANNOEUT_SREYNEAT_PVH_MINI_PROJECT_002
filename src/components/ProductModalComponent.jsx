import { useEffect, useState } from "react";
import ButtonComponent from "./ButtonComponent";
import { Select, SelectItem, Checkbox, Textarea } from "@heroui/react";

export default function ProductModalComponent({
  categories,
  onClose,
  onSubmit,
  editingProduct,
}) {
  const allColors = ["green", "gray", "red", "blue", "white"];
  const allSizes = ["s", "m", "l", "xl", "xxl", "xxxl"];
  const [name, setName] = useState(editingProduct?.name || "");
  const [price, setPrice] = useState(editingProduct?.price || "");
  const [description, setDescription] = useState(
    editingProduct?.description || "",
  );
  const [imageUrl, setImageUrl] = useState(editingProduct?.imageUrl || "");
  const [categoryId, setCategoryId] = useState(
    editingProduct?.categoryId || "",
  );
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);

  useEffect(() => {
    if (!editingProduct) {
      setName("");
      setPrice("");
      setDescription("");
      setImageUrl("");
      setCategoryId("");
      setSelectedColors([]);
      setSelectedSizes([]);
      return;
    }

    setName(editingProduct.name || "");
    setPrice(editingProduct.price || "");
    setDescription(editingProduct.description || "");
    setImageUrl(editingProduct.imageUrl || "");
    setCategoryId(editingProduct.categoryId || "");
    const colors = (editingProduct.colors || []).map((c) =>
      typeof c === "string" ? c.toLowerCase() : c.name?.toLowerCase(),
    );
    const sizes = (editingProduct.sizes || []).map((s) =>
      typeof s === "string" ? s.toLowerCase() : s.name?.toLowerCase(),
    );

    setSelectedColors(colors);
    setSelectedSizes(sizes);
  }, [editingProduct]);
  const handleSubmit = (e) => {
    e.preventDefault();

    const request = {
      name,
      description,
      colors: selectedColors,
      sizes: selectedSizes,
      price: Number(price),
      imageUrl,
      categoryId,
    };
    onSubmit(request, editingProduct?.productId);
  };
  const handleColorChange = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color],
    );
  };
  const handleSizeChange = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold">
            {editingProduct ? "Edit product" : "Create product"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black border rounded-full px-1 "
          >
            ✕
          </button>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          Demo CRUD only (local state). Refresh resets changes.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-sm font-medium">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tea-Trica BHA Foam"
                className="w-full text-sm border border-gray-300 rounded-lg py-2 px-3 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20 transition-all placeholder:text-gray-400"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium">Price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 62"
                className="w-full  text-sm border border-gray-300 rounded-lg py-2 px-3  outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20 transition-all placeholder:text-gray-400"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium">Category</label>
              <Select
                placeholder="Select category..."
                variant="bordered"
                selectedKeys={categoryId ? new Set([categoryId]) : new Set()}
                onSelectionChange={(keys) => {
                  const value = Array.from(keys)[0];
                  setCategoryId(value);
                }}
              >
                {categories.map((category) => (
                  <SelectItem
                    key={category.categoryId}
                    textValue={category.name}
                  >
                    {category.name}
                  </SelectItem>
                ))}
              </Select>
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium">
                Image URL (optional)
              </label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full  text-sm border border-gray-300 rounded-lg py-2 px-3  outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20 transition-all placeholder:text-gray-400"
              />
            </div>
            <div className="space-y-2 col-span-2">
              <label className="block text-sm font-medium">Colors</label>
              {allColors.map((item, index) => (
                <Checkbox
                  key={index}
                  isSelected={selectedColors.includes(item)}
                  onValueChange={() => handleColorChange(item)}
                  className="border border-gray-300 px-2 py-1 rounded-full me-4"
                  color="primary"
                >
                  {item}
                </Checkbox>
              ))}
            </div>
            <div></div>
            <div className="space-y-2 col-span-2">
              <label className="block text-sm font-medium">Sizes</label>
              {allSizes.map((item, index) => (
                <Checkbox
                  key={index}
                  isSelected={selectedSizes.includes(item)}
                  onValueChange={() => handleSizeChange(item)}
                  className="border border-gray-300 px-3 py-1 rounded-full me-4"
                  color="primary"
                >
                  {item}
                </Checkbox>
              ))}
            </div>
            <div></div>
            <div className="col-span-2">
              <Textarea
                label="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                labelPlacement="outside"
                placeholder="Enter product description..."
                variant="bordered"
                minRows={3}
                classNames={{
                  base: "w-full",
                  label: "text-sm font-medium text-black pb-1",
                  inputWrapper: [
                    "data-[focus=true]:border-lime-400",
                    "data-[focus=true]:ring-2",
                    "data-[focus=true]:ring-lime-400/20",
                    "transition-all",
                  ],
                  input: "text-sm placeholder:text-gray-400",
                }}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-1 border border-gray-300 rounded-full font-medium"
            >
              Cancel
            </button>
            <ButtonComponent type="submit">
              {editingProduct ? "Save change" : "Create product"}
            </ButtonComponent>
          </div>
        </form>
      </div>
    </div>
  );
}
