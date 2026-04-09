import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shirt, Sparkles, ShoppingBag, Layers, Camera, PlusCircle } from "lucide-react";

const itemTypeOptions = ["T-shirt", "Shirt", "Jeans", "Jacket", "Shoes", "Dress", "Skirt", "Coat", "Sweater", "Shorts", "Blouse"];
const colorOptions = ["Red", "Blue", "Black", "White", "Green", "Beige", "Brown", "Purple", "Yellow", "Orange", "Grey", "Navy", "Pink"];
const occasionOptions = ["Casual", "Formal", "Party", "Sports", "Business", "Travel", "Outdoor", "Evening"];

function resolvePreview(image) {
  if (!image) return null;
  return URL.createObjectURL(image);
}

export default function Upload() {
  const [image, setImage] = useState(null);
  const [itemType, setItemType] = useState("");
  const [color, setColor] = useState("");
  const [occasion, setOccasion] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryControlVisible, setGalleryControlVisible] = useState(true);

  const inputRef = useRef(null);
  const galleryPickerRef = useRef(null);

  const imagePreview = useMemo(() => resolvePreview(image), [image]);

  const galleryPreviews = useMemo(() => {
    return galleryFiles.map((file) => ({ file, url: URL.createObjectURL(file) }));
  }, [galleryFiles]);

  useEffect(() => {
    return () => {
      galleryPreviews.forEach((item) => URL.revokeObjectURL(item.url));
    };
  }, [galleryPreviews]);

  const handleFile = (file) => {
    if (!file) return;
    setImage(file);
    setGalleryControlVisible(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    handleFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files || []);
    setGalleryFiles((prev) => [...prev, ...files].slice(-12));
    if (files[0]) {
      handleFile(files[0]);
    }
  };

  const selectFromGallery = (file) => {
    setImage(file);
    setGalleryControlVisible(false);
  };

  const triggerGalleryPicker = () => {
    galleryPickerRef.current?.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image || !itemType || !color || !occasion) {
      window.alert("Please complete all fields before adding to wardrobe.");
      return;
    }

    const formData = new FormData();
    formData.append("clothing", image);
    formData.append("item_type", itemType);
    formData.append("color", color);
    formData.append("occasion", occasion);

    try {
      const res = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        window.alert("Item added to wardrobe ✅");
        setImage(null);
        setItemType("");
        setColor("");
        setOccasion("");
        setGalleryControlVisible(true);
      } else {
        window.alert("Upload failed ❌");
      }
    } catch (err) {
      console.error(err);
      window.alert("Server error ❌");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#f4e0cf] via-[#f8f2e8] to-[#ede2cd] px-4 py-10 sm:px-6 lg:px-10">
      <motion.div
        className="pointer-events-none absolute -left-12 top-8 h-44 w-44 rounded-full bg-purple-300/50 blur-3xl"
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute right-10 top-24 h-56 w-56 rounded-full bg-blue-300/45 blur-3xl"
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[90%] h-60 w-60 -translate-x-1/2 rounded-full bg-amber-300/40 blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-[1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-2xl border border-white/45 bg-white/40 p-6 shadow-xl backdrop-blur-xl sm:p-8"
        >
          <div className="relative z-10">
            <h1 className="text-3xl font-black text-slate-900 sm:text-4xl">Upload Clothing Item</h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Add your clothing to build your smart wardrobe.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <label
                htmlFor="fileInput"
                onDragEnter={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDragActive(true);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDragActive(true);
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDragActive(false);
                }}
                onDrop={handleDrop}
                className={`group relative block cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-300 ${
                  dragActive ? "border-indigo-500 bg-indigo-50/30" : "border-slate-300 bg-white/70 hover:border-indigo-300"
                }`}
              >
                <input
                  id="fileInput"
                  type="file"
                  accept="image/*"
                  ref={inputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="flex flex-col items-center justify-center gap-3">
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
                    className="relative"
                  >
                    <Camera className="h-10 w-10 text-indigo-500" />
                  </motion.div>
                  <p className="text-sm font-semibold text-slate-700">Drag & drop your clothing image or click to upload</p>
                  <p className="text-xs text-slate-500">PNG, JPG, JPEG • max 3MB</p>
                </div>

                {imagePreview && (
                  <motion.img
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    src={imagePreview}
                    alt="selected clothing"
                    className="mt-4 mx-auto h-40 w-40 rounded-xl object-cover shadow-lg"
                  />
                )}
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Item Type</label>
                  <select
                    value={itemType}
                    onChange={(e) => setItemType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 hover:border-indigo-300"
                  >
                    <option value="">Choose</option>
                    {itemTypeOptions.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Color</label>
                  <select
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 hover:border-indigo-300"
                  >
                    <option value="">Choose</option>
                    {colorOptions.map((value) => (
                      <option key={value} value={value}>{value}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Occasion</label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 hover:border-indigo-300"
                  >
                    <option value="">Choose</option>
                    {occasionOptions.map((value) => (
                      <option key={value} value={value}>{value}</option>
                    ))}
                  </select>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#d6c5ab] px-5 py-3 text-base font-bold text-slate-800 shadow-lg shadow-slate-300 transition hover:bg-[#c8b59c]"
              >
                <PlusCircle className="h-5 w-5" />Add to Wardrobe
              </motion.button>
            </form>
          </div>
        </motion.div>

          <aside className="hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="sticky top-28 rounded-2xl border border-slate-300 bg-white/85 p-5 shadow-xl backdrop-blur-xl"
            >
            <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-slate-500">PC Gallery (Select & Drag)</h3>
            <p className="mb-3 text-xs text-slate-500">Pick local images and then click to set preview for upload.</p>

            {galleryControlVisible ? (
              <>
                <input
                  ref={galleryPickerRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleGalleryChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={triggerGalleryPicker}
                  className="mb-3 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Browse PC Photos
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setGalleryControlVisible(true)}
                className="mb-3 w-full rounded-lg border border-indigo-300 bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
              >
                Reopen Photo Picker
              </button>
            )}

            <div className="grid grid-cols-2 gap-2">
              {galleryPreviews.length === 0 ? (
                <div className="col-span-2 rounded-lg border border-dashed border-slate-200 p-4 text-center text-xs text-slate-400">
                  Drop local photos here or browse from PC.
                </div>
              ) : (
                galleryPreviews.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => selectFromGallery(item.file)}
                    className="overflow-hidden rounded-lg border border-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                  >
                    <img src={item.url} alt={`gallery-${index}`} className="h-20 w-full object-cover" />
                  </button>
                ))
              )}
            </div>

            <p className="mt-3 text-xs text-slate-500">Click any thumbnail to populate the upload frame instantly.</p>
          </motion.div>
        </aside>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm text-slate-600 shadow-sm backdrop-blur sm:p-6">
        {imagePreview ? (
          <div className="flex flex-col items-center gap-3">
            <img
              src={imagePreview}
              alt="preview"
              className="h-40 w-40 rounded-lg object-cover border border-slate-300"
            />
            <p className="text-sm font-medium text-slate-700">Uploaded image preview persists while filling item fields.</p>
          </div>
        ) : (
          <p className="text-center text-slate-500">Please upload an image to preview it here while setting your type/color/occasion.</p>
        )}
      </div>
    </div>
  );
}
