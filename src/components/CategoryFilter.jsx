import Checkbox from "./Checkbox";
import { categoryTitle } from "../data/category";

function CategoryFilter({ selectedCategories, onChangeCategoryHandler }) {

    return (
        <div>
            <h3 className="text-3xl font-semibold">Category Filter</h3>
            {categoryTitle.map((category) => (
                <Checkbox
                    key={category}
                    category={category}
                    selectedCategories={selectedCategories}
                    onChangeCategory={onChangeCategoryHandler}
                />
            ))}
        </div>
    )
}

export default CategoryFilter;
