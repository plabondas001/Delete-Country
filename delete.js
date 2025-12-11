document.getElementById('btn-bd').addEventListener('click', function(){
    document.getElementById('bd').style.display = 'block'
    document.getElementById('us').style.display = 'none'
})

document.getElementById('btn-us').addEventListener('click', function(){
    document.getElementById('bd').style.display = 'none'
    document.getElementById('us').style.display = 'block'
})