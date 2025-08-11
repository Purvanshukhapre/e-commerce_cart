const cart = 0;

export const UpdateCart = (state = cart,action)=>{

    switch(action.type){
        case "ADD_ITEM" :
            return state = state+1;

        case "REMOVE_ITEM" :
            return state = state-1;

        default :
            return state;
    }

}