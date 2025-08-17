const intialStore={
    count:0
}

function counterReducer(state=intialStore,action){
    switch(action.type){
        case 'Increment':
            return {count:state.count+1};

        case 'decrement':
            return{count:count.state-1};   
         
        case 'reset':
            return{count:0};
        default:
        return state;

    }
    
}



const CounterContext=createcontext()

function Counter(){
    const [count,setCount]=useState(0);

    return(
       <CounterContext.Provider value={{count,setCount}}>
        <parent/>
       </CounterContext.Provider>
    )
}

function parent(){
    
}