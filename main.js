const inserted = document.getElementById('myInput');
inserted.addEventListener('input', function(event) {
    let converted = event.target.value;
    let nairaValue = document.getElementById('nairaId');
    nairaValue.innerHTML = converted * 1501.41;
    let poundsValue = document.getElementById('poundsId');
    poundsValue.innerHTML = converted * 0.7363;
    let eurosValue = document.getElementById('eurosId');
    eurosValue.innerHTML = converted * 0.8747;
})