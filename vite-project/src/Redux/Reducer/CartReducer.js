const initialState = {
    cart: []
  };
const CartsReducer = (state = initialState,action)=>{
    if(action.type === "ADD_TO_CART"){
        console.log("Product Added to Cart",action.payload);
    return state;
    }else{
        return state;
    }
}

export {CartsReducer};
