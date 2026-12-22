<!-- pokeball css design -->
.pokeball {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;

    position: relative;
}

.half-circle-down {
    width: 320px;
    height: 160px;
    border: 40px solid #363636;
    border-bottom: none;
    border-radius: 300px 300px 0 0;
    margin-bottom: 20px;
}

.half-circle-up {
    width: 320px;
    height: 160px;
    border: 40px solid #363636;
    border-top: none;
    border-radius: 0px 0px 300px 300px;
}

.pokeball-button {
    position: absolute;
    top: 12%;
    left: 50%;
    transform: translate(-50%, -50%);

    width: 160px;
    height: 160px;
    border-radius: 50%;
    border: 30px solid #333;
    background: white;
    cursor: pointer;
}











.poke-icon{
    display: flex;
    align-items: center;
    justify-content: flex-end;
}

.pokeball {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    border: 10px solid #363636;

    border-radius: 50%;
    width: 200px;
    height: 200px;

    position: relative;
    transform: translateX(0px);
}

.half-circle-down {
    width: 180px;
    height: 160px;
    border: 10px solid #363636;
    border-bottom: none;
    border-radius: 50%;
    margin-bottom: 10px;
    transform: translateY(-1px);
}

.half-circle-up {
    width: 80px;
    height: 30px;
    border: 10px solid #363636;
    border-top: none;
    border-radius:  50%;
    transform: translateY(1px);
}

.pokeball-circle {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);

    width: 25px;
    height: 25px;
    border-radius: 50%;
    border: 6px solid #000000;
    cursor: pointer;
}