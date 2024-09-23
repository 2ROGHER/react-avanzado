import { v4 } from "uuid"
import { ADD_COLOR, RATE_COLOR, REMOVE_COLOR, SORT_COLOR } from "../action-types"

// Estos son los Actions Creator, generalmente conocidos.

// Aqui deberia estar toda la logica para crer las (acciones).
// Color action
export const addColorAction = (title, color) =>
({
    type: ADD_COLOR, // the action type
    payload: {
        id: v4(),
        title,
        color,
        timestamp: new Date().toString(),
    }
})

export const rateColorAction = (id, rating) =>
({
    type: RATE_COLOR,
    payload: { id, rating },
})


// Colors arrays action

export const removeColorAction = id =>
({
    type: REMOVE_COLOR,
    payload: id,
})

export const sortColorsAction = sortBy =>
    (sortBy === "rating") ?
        ({
            type: SORT_COLOR,
            payload: "SORTED_BY_RATING",
        }) :
        (sortBy === "title") ?
            ({
                type: SORT_COLOR,
                payload: "SORTED_BY_TITLE",
            }) :
            ({ type: SORT_COLOR, payload: "SORTED_BY_DATE" });