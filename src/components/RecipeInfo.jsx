import { useState } from "react";
import { Upload } from "lucide-react";

const RecipeInfo = ({recipeName}) => {

  const [selectedImage, setSelectedImage] = useState(null);

  const handleOnChange = (e) => {

    setSelectedImage(URL.createObjectURL(e.target.files[0]));

  }

  return (

    <div>
      <input 
        type="file" 
        id="fileInput" 
        hidden 
        accept="image/*"
        onChange={handleOnChange}
      /> 

      <label htmlFor="fileInput">

        <span className="flex gap-2 justify-center w-full bg-primary-foreground cursor-pointer border rounded p-2 hover:bg-accent hover:text-accent-foreground transition duration-300">
          <Upload />
          Upload Recipe Image
        </span>

      </label>

      {selectedImage && 
        (
          
          <div className="flex justify-center mt-5 mb-5">
            <img src={selectedImage} alt="Recipe Image" 
              className="w-60 h-60 md:w-96 md:h-96 border-4 rounded p-3"            
            />
          </div>

        )
      
      }

      <h1 className="text-center font-bold text-lg md:text-xl mt-5">{recipeName ? `Recipe Name: ${recipeName}` : "No recipe name yet."}</h1>

    </div>

  )
}

export default RecipeInfo;