import React from "react";
import { useCart } from "../Context/CartProvider";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Divider,
  Paper,
} from "@mui/material";

const Cart = () => {
  const { cart, removeFromCart } = useCart();
  console.log("Cart items:", cart);

  
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Box sx={{ padding: 4, backgroundColor: "#f9fafc", minHeight: "100vh" }}>
      <Typography
        variant="h3"
        gutterBottom
        sx={{ textAlign: "center", fontWeight: "bold", color: "#1976d2" }}
      >
        🛒 Shopping Cart
      </Typography>

      {cart.length === 0 ? (
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            textAlign: "center",
            backgroundColor: "#fff3f3",
            border: "1px dashed #d32f2f",
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" color="error">
            No items in cart
          </Typography>
        </Paper>
      ) : (
        <Box>
          {cart.map((item) => (
            <Card
              key={item._id}
              sx={{
                marginBottom: 3,
                borderRadius: 3,
                boxShadow: 4,
                background: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
              }}
            >
              <CardContent
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                
                <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "contain",
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                      backgroundColor: "white",
                      padding: "5px",
                    }}
                  />

                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body1" color="green" fontWeight="bold">
                      ${item.price}
                    </Typography>
                    <Typography variant="body2" color="primary">
                      {item.category}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        maxWidth: "350px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        color: "text.secondary",
                      }}
                    >
                      {item.description}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ marginTop: 1, fontWeight: "bold" }}
                    >
                      Quantity: {item.quantity}
                    </Typography>
                  </Box>
                </Box>

               
                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  onClick={() => removeFromCart(item._id)}
                  sx={{
                    borderRadius: "20px",
                    fontWeight: "bold",
                    textTransform: "none",
                    px: 3,
                  }}
                >
                   Remove
                </Button>
              </CardContent>
            </Card>
          ))}

        
          <Paper
            elevation={4}
            sx={{
              marginTop: 4,
              padding: 3,
              borderRadius: 3,
              background: "linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)",
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography variant="h5" fontWeight="bold">
                Total:
              </Typography>
              <Typography
                variant="h5"
                sx={{ fontWeight: "bold", color: "#2e7d32" }}
              >
                ${total.toFixed(2)}
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{
                fontWeight: "bold",
                borderRadius: "25px",
                py: 1.5,
                fontSize: "16px",
                background: "linear-gradient(135deg, #2196f3 0%, #21cbf3 100%)",
              }}
            >
              Proceed to Checkout
            </Button>
          </Paper>
        </Box>
      )}
    </Box>
  );
};

export default Cart;
