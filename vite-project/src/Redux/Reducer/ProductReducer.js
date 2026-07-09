const initialState = {
    products: []
  };
const ProductReducer = (state = initialState,action)=>{
    if(action.type === "ADD_PRODUCT"){
        console.log("Product Added",action.payload);
        return {
            products:[...state.products,action.payload]
        };
    }else{
        return state;
    }

}

export default ProductReducer;