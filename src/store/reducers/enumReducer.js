export function enumReducer(state = {}, action) {
    switch (action.type) {
        case "ADD_ENUM":
            return {};
        default:
            return state;
    }
}
