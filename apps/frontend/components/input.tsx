interface inputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input(props:inputProps) {
    return(
        <input
           {...props}
           className="border rounded px-3 py-2 w-full"  
        
        />
    )
}    