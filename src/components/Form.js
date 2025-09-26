import * as React from 'react';
import { alpha, styled } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import axios from 'axios';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from "../Context/AuthProvider";

const CssTextField = styled(TextField)({
  '& label.Mui-focused': { color: '#A0AAB4' },
  '& .MuiInput-underline:after': { borderBottomColor: '#B2BAC2' },
  '& .MuiOutlinedInput-root': {
    '& fieldset': { borderColor: '#E0E3E7' },
    '&:hover fieldset': { borderColor: '#B2BAC2' },
    '&.Mui-focused fieldset': { borderColor: '#6F7E8C' },
  },
});

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': { marginTop: theme.spacing(3) },
  '& .MuiInputBase-input': {
    borderRadius: 4,
    position: 'relative',
    backgroundColor: '#F3F6F9',
    border: '1px solid',
    borderColor: '#E0E3E7',
    fontSize: 16,
    padding: '10px 12px',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow',
    ]),
    fontFamily: [
      '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto',
      '"Helvetica Neue"', 'Arial', 'sans-serif',
      '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"',
    ].join(','),
    '&:focus': {
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main,
    },
  },
}));


const FileInput = styled('input')({
  display: 'none',
});

const FileInputLabel = styled('label')(({ theme, error }) => ({
  display: 'inline-block',
  padding: '10px 15px',
  backgroundColor: '#F3F6F9',
  border: error ? '2px solid red' : '1px solid #E0E3E7',
  borderRadius: '4px',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  width: '100%',
  textAlign: 'center',
  marginTop: theme.spacing(3),
  '&:hover': {
    backgroundColor: '#E8F4FD',
    borderColor: '#B2BAC2',
  },
}));

export default function AddForm({ prod, setProd, setDrawerOpen }) {
  const { user } = useAuth();

  const [item, setItem] = useState({
    title: "",
    price: "",
    category: "",
    description: ""
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  
  const validateField = (name, value) => {
    let message = "";
    if (!value?.trim()) {
      message = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
    } else if (name === "price" && isNaN(Number(value))) {
      message = "Price must be a number";
    }
    setFormErrors(prev => ({ ...prev, [name]: message }));
    return message === "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem({ ...item, [name]: value });
    setFormErrors(prev => ({ ...prev, [name]: "" }));
  };

  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    setFormErrors(prev => ({ ...prev, image: "" }));
    
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleAddButton = async (e) => {
    e.preventDefault();
    
    console.log(" Form submission started...");
    console.log(" Image file:", imageFile);
    console.log(" Form data:", item);

    
    let valid = true;
    for (const field of ["title", "price", "category", "description"]) {
      if (!validateField(field, item[field])) valid = false;
    }
    if (!imageFile) {
      setFormErrors(prev => ({ ...prev, image: "Image is required" }));
      valid = false;
      console.log(" No image file selected");
    }

    if (!valid) {
      console.log("Validation failed");
      return;
    }

    if (imageFile) {
      console.log("📸 File details:", {
        name: imageFile.name,
        size: imageFile.size,
        type: imageFile.type,
        lastModified: new Date(imageFile.lastModified)
      });
    }

    const formData = new FormData();
    formData.append("title", item.title);
    formData.append("price", item.price);
    formData.append("category", item.category);
    formData.append("description", item.description);
    formData.append("image", imageFile);

    console.log(" FormData contents:");
    for (let [key, value] of formData.entries()) {
      if (value instanceof File) {
        console.log(`  ${key}:`, { name: value.name, size: value.size, type: value.type });
      } else {
        console.log(`  ${key}:`, value);
      }
    }

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post("http://localhost:5000/product/add", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(" Backend response:", response.data);
      console.log("Image path in response:", response.data.data?.image);
      
      toast.success("Product added successfully!!");
      setProd(prev => [...prev, response.data.data]);
      if (setDrawerOpen) setDrawerOpen(false);
      
      
      setItem({ title: "", price: "", category: "", description: "" });
      setImageFile(null);
      setImagePreview(null);
    } catch (error) {
      console.error(" Error adding product:", error);
      console.error(" Error response:", error.response?.data);
      console.error(" Full error object:", error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleAddButton}
      noValidate
      sx={{
        display: 'grid',
        gap: 2,
        maxWidth: '500px',
        margin: '0 auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '10px',
        backgroundColor: 'rgb(249, 249, 249)',
        boxShadow: 'rgba(0, 0, 0, 0.1) 0px 2px 5px'
      }}
    >
      <h1>Add Product</h1>

      {['title', 'price', 'category', 'description'].map((field, idx) => (
        <FormControl variant="standard" key={idx}>
          <InputLabel shrink>
            {field.charAt(0).toUpperCase() + field.slice(1)}
          </InputLabel>
          <BootstrapInput
            type={field === 'price' ? 'number' : 'text'}
            value={item[field]}
            name={field}
            onChange={handleChange}
            onBlur={(e) => validateField(field, e.target.value)}
            multiline={field === 'description'}
            rows={field === 'description' ? 4 : undefined}
            required
            style={{ border: formErrors[field] ? "2px solid red" : undefined }}
          />
          {formErrors[field] && (
            <span style={{ color: "red", fontSize: "0.85rem" }}>
              {formErrors[field]}
            </span>
          )}
        </FormControl>
      ))}

      {/* File input */}
      <FormControl variant="standard">
        <InputLabel shrink>Image</InputLabel>
        <FileInput
          id="image-upload"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
        />
        <FileInputLabel 
          htmlFor="image-upload" 
          error={formErrors.image}
        >
          {imageFile ? `Selected: ${imageFile.name}` : "Choose Image File"}
        </FileInputLabel>
        
        {imagePreview && (
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <img
              src={imagePreview}
              alt="Preview"
              style={{
                maxWidth: '200px',
                maxHeight: '200px',
                objectFit: 'cover',
                borderRadius: '8px',
                border: '1px solid #ddd'
              }}
            />
          </Box>
        )}
        
        {formErrors.image && (
          <span style={{ color: "red", fontSize: "0.85rem" }}>
            {formErrors.image}
          </span>
        )}
      </FormControl>

      <Button
        type="submit"
        style={{ backgroundColor: 'green' }}
        variant="contained"
      >
        Add Product
      </Button>
    </Box>
  );
}
