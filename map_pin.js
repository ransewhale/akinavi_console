var map = L.map('dashboard-map').setView([35.63673798643669, 139.57168385234834], 15);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

var marker =  new Array(
    L.marker([35.639224556577766, 139.5705789398635]).addTo(map),
    L.marker([35.637052264477084, 139.56808328219225]).addTo(map),
    L.marker([35.635629287341125, 139.57586979753452]).addTo(map)
);


marker[0].on('click', function(e) {
    window.location.href = './detail_for_gov.html';
});

marker[1].on('click', function(e) {
    window.location.href = './detail_for_gov.html';
});

marker[2].on('click', function(e) {
    window.location.href = './detail_for_gov.html';
});
// 35.639224556577766, 139.5705789398635
// 35.637052264477084, 139.56808328219225
// 35.635629287341125, 139.57586979753452