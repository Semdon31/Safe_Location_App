
export function Button(props){

    return(
        <>
            <button style = {{color: props.color}}>
                <p>{props.text}</p>
            </button>
        </>
    )
}