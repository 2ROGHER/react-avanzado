export const addColorAction = color =>
({
    type: ADD_COLOR, // the action type
    payload: color,
})

export const rateColorAction = (id, rating) =>
({
    type: RATE_COLOR,
    payload: { id, rating },
}) 