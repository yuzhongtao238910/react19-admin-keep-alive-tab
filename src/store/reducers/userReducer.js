export function userReducer(state = {}, action) {
    switch (action.type) {
        case "ADD_USERINFO":
            return {
                userInfo: action.payload,
            };
        default:
            return state;
    }
}
