var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelite_1 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_LINERAILWAY_2 = new ol.format.GeoJSON();
var features_LINERAILWAY_2 = format_LINERAILWAY_2.readFeatures(json_LINERAILWAY_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LINERAILWAY_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LINERAILWAY_2.addFeatures(features_LINERAILWAY_2);
var lyr_LINERAILWAY_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LINERAILWAY_2, 
                style: style_LINERAILWAY_2,
                popuplayertitle: 'LINE RAILWAY',
                interactive: true,
                title: '<img src="styles/legend/LINERAILWAY_2.png" /> LINE RAILWAY'
            });
var format_noderailway_3 = new ol.format.GeoJSON();
var features_noderailway_3 = format_noderailway_3.readFeatures(json_noderailway_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_noderailway_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_noderailway_3.addFeatures(features_noderailway_3);
var lyr_noderailway_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_noderailway_3, 
                style: style_noderailway_3,
                popuplayertitle: 'node railway',
                interactive: true,
                title: '<img src="styles/legend/noderailway_3.png" /> node railway'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleSatelite_1.setVisible(false);lyr_LINERAILWAY_2.setVisible(true);lyr_noderailway_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatelite_1,lyr_LINERAILWAY_2,lyr_noderailway_3];
lyr_LINERAILWAY_2.set('fieldAliases', {'nama': 'Nama Jalur', });
lyr_noderailway_3.set('fieldAliases', {'Nama': 'Nama Stasiun', });
lyr_LINERAILWAY_2.set('fieldImages', {'nama': 'TextEdit', });
lyr_noderailway_3.set('fieldImages', {'Nama': 'TextEdit', });
lyr_LINERAILWAY_2.set('fieldLabels', {'nama': 'inline label - visible with data', });
lyr_noderailway_3.set('fieldLabels', {'Nama': 'inline label - visible with data', });
lyr_noderailway_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});