'use client';
import { useState } from "react";
import { useCreateProductMutation } from '@/features/api/apiSlice';

interface FormData {
    productName: string;
    category: string;
    description: string;
    quantity: number | '';
    condition: string;
    originalPrice: number | '';
    listingPrice: number | '';
    additionalDetails: string;
    highlights: string;
    shippingOption: string;
    tags: string;
    photos: File[];
}

interface FormErrors {
    [key: string]: string;
}


const ListNewProduct = () => {
    const [createListing] = useCreateProductMutation();

    const [formData, setFormData] = useState<FormData>({
        productName: '',
        category: '',
        description: '',
        quantity: '',
        condition: '',
        originalPrice: '',
        listingPrice: '',
        additionalDetails: '',
        highlights: '',
        shippingOption: '',
        tags: '',
        photos: []
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [images, setImages] = useState<File[]>([]);
    const [tags, setTags] = useState<string[]>([]);
    const [input, setInput] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, files } = e.target as HTMLInputElement;
        if (name === 'photos' && files) {
            setFormData({ ...formData, [name]: Array.from(files) });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            setImages([...images, ...newFiles]);
        }
    };

    const validate = () => {
        const newErrors: FormErrors = {};
        if (!formData.productName) newErrors.productName = 'Product name is required';
        if (!formData.category) newErrors.category = 'Category is required';
        if (!formData.description) newErrors.description = 'Description is required';
        if (!formData.condition) newErrors.condition = 'Condition is required';
        if (formData.quantity === '' || isNaN(Number(formData.quantity)) || formData.quantity < 1) {
            newErrors.quantity = 'Quantity must be a valid number';
        }
        if (formData.originalPrice === '' || isNaN(Number(formData.originalPrice))) {
            newErrors.originalPrice = 'Original price must be a valid number';
        }
        if (formData.listingPrice === '' || isNaN(Number(formData.listingPrice))) {
            newErrors.listingPrice = 'Listing price must be a valid number';
        }
        if (!formData.highlights) newErrors.highlights = 'Highlights is required';
        if (!formData.shippingOption) newErrors.shippingOption = 'Shipping Option is required';



        return newErrors;
    };

        const handleSubmit = async (e: React.FormEvent) => {
            e.preventDefault();

            const validationErrors = validate();
            if (Object.keys(validationErrors).length > 0) {
                setErrors(validationErrors);
                return;
            }

            const form = new FormData();

            form.append('name', formData.productName);
            form.append('category', formData.category);
            form.append('description', formData.description);
            form.append('quantity', formData.quantity.toString());
            form.append('originalPrice', formData.originalPrice.toString());
            form.append('listingPrice', formData.listingPrice.toString());
            form.append('condition', formData.condition);

            form.append('highlights', formData.highlights);
            form.append('shipping', formData.shippingOption);
            form.append('tags', formData.tags);
            form.append('additionalInfo', JSON.stringify({ note: formData.additionalDetails }));
            form.append('sellerId', '4927778f-dfb9-4854-867f-870506808578');

            for (const image of images) {
                form.append('media', image);
            }

            try {
                const result = await createListing(form).unwrap();
                alert(`Product listed successfully with ID: ${result.productId}`);
            } catch (error) {
                console.error('Create listing failed:', error);
                alert('Something went wrong while creating the product.');
            }
        };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
            e.preventDefault();
            if (!tags.includes(input.trim())) {
                setTags([...tags, input.trim()]);
            }
            setInput('');
        } else if (e.key === 'Backspace' && !input && tags.length) {
            setTags(tags.slice(0, -1));
        }
    };

    const removeTag = (index: number) => {
        setTags(tags.filter((_, i) => i !== index));
    };




    const inputStyle = "w-full h-[46px] p-2 rounded-[6px] border border-[#D9D9D9] text-[#7D7D7D] placeholder-[#7D7D7D]";
    const labelStyle = "block font-semibold font-Montserrat text-black text-[18px] mb-[10px]"
    const errorStyle = "text-red-500 text-sm mt-1"


    return (
        <section className="bg-[#F3F3F3] p-6">
            <h2 className="text-black text-[24px] font-semibold mb-6">List New Product</h2>
            <form onSubmit={handleSubmit} className="flex gap-6">
                <div className="w-1/2 space-y-[27px]">
                    <div>
                        <label className={labelStyle}>Product Name</label>
                        <input
                            type="text"
                            name="productName"
                            value={formData.productName}
                            onChange={handleChange}
                            placeholder="Give your product a clear, descriptive name that stands out."
                            className={inputStyle}
                        />
                        {errors.productName && <p className={errorStyle}>{errors.productName}</p>}
                    </div>

                    <div>
                        <label className={labelStyle}>Category</label>
                        <input
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            placeholder="Choose a category to help customers find your product."
                            className={inputStyle}
                        />
                        {errors.category && <p className={errorStyle}>{errors.category}</p>}
                    </div>

                    <div>
                        <label className={labelStyle}>Product Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Provide a detailed and engaging description. Highlight key features, materials, benefits, or unique selling points."
                            className="w-[550px] h-[137px]  p-2 rounded-[6px] border border-[#D9D9D9] text-[#7D7D7D] placeholder-[#7D7D7D]"
                        />
                        {errors.description && <p className={errorStyle}>{errors.description}</p>}
                    </div>

                    <div>
                        <label className={labelStyle}>Quantity</label>
                        <input
                            type="number"
                            name="quantity"
                            value={formData.quantity}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    quantity: e.target.value === '' ? '' : parseInt(e.target.value)
                                })
                            }
                            placeholder="Enter some quantity"
                            className={inputStyle}
                        />
                        {errors.quantity && <p className={errorStyle}>{errors.quantity}</p>}
                    </div>

                    <div>
                        <label className={labelStyle}>Condition</label>
                        <select
                            name="condition"
                            value={formData.condition}
                            onChange={handleChange}
                            className={inputStyle}
                        >
                            <option value="" disabled>What condition is it in?</option>
                            <option value="standard">Good</option>
                            <option value="express">Bad</option>
                        </select>
                        {errors.condition && <p className={errorStyle}>{errors.condition}</p>}
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className={labelStyle}>Original Price</label>
                            <input
                                type="number"
                                step="0.01"
                                name="originalPrice"
                                value={formData.originalPrice}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        originalPrice: e.target.value === '' ? '' : parseFloat(e.target.value)
                                    })
                                }
                                className={inputStyle}
                                placeholder="$0"
                            />
                            {errors.originalPrice && <p className={errorStyle}>{errors.originalPrice}</p>}
                        </div>
                        <div className="flex-1">
                            <label className={labelStyle}>Listing Price</label>
                            <input
                                type="number"
                                step="0.01"
                                name="listingPrice"
                                value={formData.listingPrice}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        listingPrice: e.target.value === '' ? '' : parseFloat(e.target.value)
                                    })
                                }
                                className={inputStyle}
                                placeholder="$0"
                            />
                            {errors.listingPrice && <p className={errorStyle}>{errors.listingPrice}</p>}
                        </div>
                    </div>

                    <div>
                        <label className={labelStyle}>Additional Details</label>
                        <input
                            type="text"
                            name="additionalDetails"
                            value={formData.additionalDetails}
                            onChange={handleChange}
                            className={inputStyle}
                        />
                    </div>
                </div>

                {/* Right half */}
                <div className="w-1/2 space-y-[27px]">
                    <div>
                        <label className={labelStyle}>Photos & Videos</label>
                        <div className=" w-[557px] h-[327px] border border-gray-300 rounded-[6px] flex items-center justify-center bg-white mb-4">
                            <span className="material-icons-outlined text-gray-400 text-5xl">
                                insert_photo
                            </span>
                        </div>

                        <div className="flex gap-2">

                            {images.slice(0, 3).map((file, index) => (
                                <img
                                    key={index}
                                    src={URL.createObjectURL(file)}
                                    alt={`thumb-${index}`}
                                    className="w-[131px] h-[130px] rounded border object-cover"
                                />
                            ))}

                            <label className="w-[131px] h-[130px] border border-gray-300 rounded flex items-center justify-center cursor-pointer bg-white">
                                <span className="material-icons-outlined text-gray-500 text-2xl">+</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleUpload}
                                    className="hidden"
                                />
                            </label>
                        </div>

                    </div>

                    <div>
                        <label className={labelStyle}>Highlights</label>
                        <input
                            type="text"
                            name="highlights"
                            value={formData.highlights}
                            onChange={handleChange}
                            placeholder="Add highlight key features, materials, benefits, or USPs for the products."
                            className={inputStyle}
                        />
                        {errors.highlights && <p className={errorStyle}>{errors.highlights}</p>}
                    </div>

                    <div>
                        <label className={labelStyle}>Shipping Option</label>
                        <select
                            name="shippingOption"
                            value={formData.shippingOption}
                            onChange={handleChange}
                            className={inputStyle}
                        >
                            <option value="" disabled>Select your shipping option from the list.</option>
                            <option value="standard">Standard Shipping</option>
                            <option value="express">Express Shipping</option>
                        </select>
                        {errors.shippingOption && <p className={errorStyle}>{errors.shippingOption}</p>}

                    </div>

                    <div>
                        <label className={labelStyle}>Tags</label>
                        <div className="w-full h-[46px] border border-[#D9D9D9] bg-white rounded-[6px] px-2 flex items-center flex-wrap gap-2 overflow-y-auto">
                            {tags.map((tag, index) => (
                                <div key={index} className="bg-[#2D2B35] text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm">
                                    <span>{tag}</span>
                                    <button
                                        type="button"
                                        onClick={() => removeTag(index)}
                                        className="text-white hover:text-gray-300 focus:outline-none"
                                    >
                                        &times;
                                    </button>
                                </div>
                            ))}
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Type and press Enter"
                                className="flex-1 min-w-[100px] border-none focus:outline-none text-sm text-[#7D7D7D]"
                            />
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button
                            type="submit"
                            className="!bg-gray-700 !text-white !px-4 !py-2 !rounded !hover:bg-gray-800 !w-full !max-w-xs !block"
                        >
                            List your item
                        </button>

                    </div>
                </div>
            </form>
        </section>
    );
};

export default ListNewProduct;
