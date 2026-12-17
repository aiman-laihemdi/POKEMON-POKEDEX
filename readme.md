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