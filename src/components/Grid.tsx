const Grid = () => {
    return(
        <div className="">

            <div className="grid md:grid-cols-3 m-5  gap-2 lg:grid-cols-4  sm:grid-cols-2">
                <div className=" h-50 bg-sky-500 rounded hover:text-yellow-500 hover:font-bold hover:text-lg flex justify-center items-center">child 1</div>
                <div className="  h-50 bg-red-500 rounded flex justify-center items-center shadow">Child 2</div>
                <div className="  h-50 bg-violet-500 rounded flex justify-center items-center">Child 3</div>
                <div className="  h-50 bg-purple-500 rounded flex justify-center items-center">Child 4</div>
                <div className=" h-50 bg-sky-500 rounded flex justify-center items-center">child 5</div>
                <div className="  h-50 bg-red-500 rounded flex justify-center items-center">Child 6</div>
                <div className="  h-50 bg-violet-500 rounded flex justify-center items-center">Child 7</div>
                <div className="  h-50 bg-purple-500 rounded flex justify-center items-center">Child 8</div>
                
            </div>

        </div>
    )
}
export default Grid;