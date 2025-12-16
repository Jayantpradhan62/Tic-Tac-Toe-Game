import { useState } from "react";

export default function Player({initialName,symbol, isActive, onChangeName}){

    const [playerName,setPlayerName] = useState(initialName);
    
    const [isEditing, setIsEditing] = useState(false);


    function handleClick() {
      setIsEditing((editing) => !editing )

      if (isEditing) {
        onChangeName(symbol,playerName);
      }

    }

    return (
        <li className={ isActive ? "active" : undefined}> 
        <span className="player">
            {
              !isEditing  ? <span className="player-name">{playerName}</span> : 
                  <input type="text" name="player" value={playerName} onChange={
                    (event) => {
                      setPlayerName(event.target.value);
                    }
                  }/>
            }
          
        <span className="player-symbol">{symbol}</span>
        </span>
        <button onClick={handleClick}>{!isEditing ? "Edit" : "Save" }</button>
      </li>
    );
}