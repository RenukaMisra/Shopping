import { AppBar, Toolbar, Typography, IconButton, Button, Badge } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthProvider";
import { useCart } from "../Context/CartProvider";   

function Navbar() {
  const { user, logout } = useAuth(); 
  const { cart } = useCart();         
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <AppBar position="static">
      <Toolbar style={{ display: "flex", justifyContent: "space-between" }}>
        
      
        <Typography
          variant="h6"
          component={Link}
          to="/"
          style={{ textDecoration: "none", color: "white" }}
        >
          TechZone
        </Typography>

       
        <div>
          {user ? (
            <>
             
              <IconButton
                component={Link}
                to="/cart"
                style={{ color: "white" }}
              >
                <Badge badgeContent={cart.length} color="error">
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>

           
              <Button
                color="inherit"
                onClick={handleLogout}
                style={{ marginLeft: "10px" }}
              >
                Logout
              </Button>
            </>
          ) : (
            <Button color="inherit" component={Link} to="/">
              Login
            </Button>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
