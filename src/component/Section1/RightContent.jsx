import RightCard from "./RightCard";

const RightContent = (props) => {
    return (
        <div className='h-full w-2/3'>
            <div  id='right'className='flex gap-6 overflow-x-auto pb-4'>


                {props.users.map(function (elem ,idx) {
                    return <RightCard  key={idx} id={idx} img={elem.img} tag={elem.tag} />
                })}

            </div>
        </div>
    );
}

export default RightContent;