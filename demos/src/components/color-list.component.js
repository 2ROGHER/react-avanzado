// Implementacion sin Redux
import { rateColorAction, removeColorAction } from "../redux/actions";
import { sortFunction } from '../helpers/sort-array';
import Color from "./color.component";
// Sin Redux y pasando a traves de props con el primer metdo
export const ColorList = ({ colors = [], onRate = f => f, onRemove = f => f }) =>
    <div className="color-list">
        {
            (colors.length === 0) ?
                <p>No Colors Listed. (Add a Color)</p> :
                colors.map((c, i) =>
                    <Color key={c.id} {...colors} onRate={onRate} onRemove={onRemove} />
                )
        }
    </div>

// implementacion con Redux
export const ColorListRedux = ({ store }) => {
    const { colors, sort } = store.getState(); // get the state

    const sortedColors = [...colors].sort(sortFunction(sort)); //here this is a function to sort the colors arrays.
    return (
        <div className="color-list">
            {(colors.length === 0) ?
                <p>No colors listed. (Add color first)</p> :
                sortedColors.map(color =>
                    <Color
                        key={color.id}
                        {...colors}
                        onRate={(rating) => store.dispatch(rateColor(color.id, rating))}
                        onRemove={() => store.dispatch(removeColorAction(color.id))}
                    />
                )

            }
        </div>
    )

}