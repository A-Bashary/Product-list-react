import data from '../data.json'

function DessertsCard() {
    return (
        <>
            {data.map((item, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 ml-5 p-4">
                    <div>
                        <img src={item.image.desktop} alt={item.name} />
                        <button>Add to Cart</button>
                    </div>
                </div>
            ))}

        </>
    )
}

export default DessertsCard