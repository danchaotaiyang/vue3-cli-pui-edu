import * as Cesium from 'cesium';

export const cesiumToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI0MDExMzYxOS01MjkwLTQwNTItYmRlNS0xYTdkOTFmMzI2ZGIiLCJpZCI6MTIwNzIxLCJpYXQiOjE2NzMyNDU5Nzl9.w6KLKikDPU6InwqCbqmxeA0AE8h8WP2lfk5cQgXHG00';

/*  Camera
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
export class Camera {
    constructor(viewer) {
        this.viewer = viewer;
        this.camera = viewer.camera;
    }

    flyTo(destination) {
        this.camera.flyTo({
            destination,
            orientation: {
                heading: Cesium.Math.toRadians(20),
                pitch: Cesium.Math.toRadians(-90),
                roll: 0
            },
            pitchAdjustHeight: -90,
            maximumHeight: 5000,
            flyOverLongitude: 100
        });
    }

    toView(destination, orientation) {
        this.camera.setView({
            destination,
            orientation: typeof orientation === 'undefined'
                ? {
                    heading: Cesium.Math.toRadians(360),
                    pitch: Cesium.Math.toRadians(-90),
                    roll: 0
                }
                : orientation
        });
    }

    topView(entity) {
        this.viewer.trackedEntity = undefined;
        this.viewer.zoomTo(entity, new Cesium.HeadingPitchRange(0, Cesium.Math.toRadians(-90)));
    }

    sideView(entity) {
        this.viewer.trackedEntity = undefined;
        this.viewer.zoomTo(entity, new Cesium.HeadingPitchRange(Cesium.Math.toRadians(-90), Cesium.Math.toRadians(-15), 10000));
    }

    aircraftView(entity) {
        this.viewer.trackedEntity = entity;
    }

    zoomTo(data) {
        this.viewer.zoomTo(data, new Cesium.HeadingPitchRange(.5, -.2, data.boundingSphere.radius * 1));
    }

    toHome() {
        this.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(117.191166, 34.289749, 1000)
        });
    }
}

/*  Tools
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
export class Tools {
    constructor() {

    }

    arrForEach(arr, func) {
        try {
            for (let i = 0; i < arr.length; i++) {
                const bool = typeof func === 'function' && func(arr[ i ], i, arr);
                if (typeof bool === 'boolean' && bool) {
                    return;
                }
            }
        } catch (e) {
            console.warn(e);
        }
    }
}

/*  Entities
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
export class Entities {

    defaultImg = '/practice/cesium/example-27/img/zb.png';

    constructor(viewer) {
        this.entities = viewer.entities;
    }

    add(entity) {
        return this.entities.add(entity);
    }

    remove(entity) {
        this.entities.remove(entity);
    }

    removeAll() {
        this.entities.removeAll();
    }

    createEntity() {
        return new Cesium.Entity();
    }

    getPoint() {
        return new Cesium.PointGraphics({
            color: Cesium.Color.GREEN,
            pixelSize: 5,
            outlineColor: Cesium.Color.WHITE,
            outlineWidth: 1
        });
    }

    getLine(positions, material) {
        return new Cesium.PolylineGraphics({
            show: true,
            positions,
            material,
            width: 1
        });
    }

    getLabel(text, offset = new Cesium.Cartesian2(0, 20)) {
        return new Cesium.LabelGraphics({
            text,
            font: '14px sans-serif',
            fillColor: Cesium.Color.GOLD,
            style: Cesium.LabelStyle.FILL_AND_OUTLINE,
            outlineWidth: 2,
            showBackground: true,
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
            pixelOffset: offset
        });
    }

    getBillboard(image = this.defaultImg, width = 35, height = 35) {
        return new Cesium.BillboardGraphics({
            image,
            width,
            height,
            clampToGround: true,
            pixelOffset: new Cesium.Cartesian2(0, -20)
        });
    }

    getPath(color, glowPower, width) {
        return new Cesium.PathGraphics({
            resolution: 1,
            material: new Cesium.PolylineGlowMaterialProperty({
                glowPower, color
            }),
            width
        });
    }

    getModel(e) {
        return new Cesium.ModelGraphics({
            uri: e.url,
            scale: 6,
            minimumPixelSize: 64
        });
    }

    getEllipse(options) {
        const r = typeof options.r === 'undefined' ? 1000000 : options.r;
        return new Cesium.EllipseGraphics({
            semiMajorAxis: r,
            semiMinorAxis: r,
            material: Cesium.Color.RED.withAlpha(.5),
            outline: true
        });
    }

    getEllipsoid(options) {
        const r = typeof options.r === 'undefined' ? 1000000 : options.r;
        return new Cesium.EllipsoidGraphics({
            radii: new Cesium.Cartesian3(r, r, r),
            maximumCone: Cesium.Math.PI_OVER_TWO,
            stackPartitions: 56,
            slicePartitions: 56,
            outlineWidth: 2,
            outlineColor: Cesium.Color.YELLOW,
            material: Cesium.Color.RED.withAlpha(.1),
            outline: true
        });
    }

    createPoint(position, label = false, point = false, billboard = false) {
        const entity = this.createEntity();
        entity.position = position;
        if (point) {
            entity.point = this.getPoint();
        }
        if (billboard) {
            entity.billboard = this.getBillboard(billboard);
        }
        if (label) {
            entity.label = this.getLabel(label);
        }
        return this.add(entity);
    }

    createLine(position, oid = '', color = Cesium.Color.BLUE) {
        const entity = this.createEntity();
        entity.position = position;
        entity.polyline = this.getLine(position, color);
        entity.oid = oid;
        return this.add(entity);
    }

    getCustomRadar(position, r) {
        return {
            position,
            orientation: Cesium.Transforms.headingPitchRollQuaternion(position, r),
            rectangularSensor: new Cesium.RectangularSensorGraphics({
                radius: 380000,
                xHalfAngle: Cesium.Math.toRadians(50),
                yHalfAngle: Cesium.Math.toRadians(50),
                material: new Cesium.Color(1, 0, 1, .4),
                lineColor: new Cesium.Color(1, 0, 1, 1),
                showScanPlane: true,
                scanPlaneColor: new Cesium.Color(0, 1, 1, 1),
                scanPlaneMode: 'vertical',
                scanPlaneRate: 3,
                showThroughEllipsoid: !1
            })
        };
    }

    createMsgTip() {
        this._resultTip = this.entities.add({
            id: Cesium.createGuid(),
            label: {
                fillColor: Cesium.Color.YELLOW,
                showBackground: true,
                font: '14px monospace',
                horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        });
        return this._resultTip;
    }

    showTip(label, show, position, message, options) {
        label.show = show;
        if (show) {
            if (position) {
                label.position = position;
            }
            if (message) {
                label.label.text = message;
            }
            if (options) {
                for (const key in options) {
                    if (label.key) {
                        label.key = options[ key ];
                    }
                }
            }
        }
    }

    drawPoint(position, pixelSize, color, id) {
        if (Array.isArray(position)) {
            position = Cesium.Cartesian3.fromDegrees(position[ 0 ], position[ 1 ], position[ 2 ] || 0);
        }
        let options = {
            position,
            point: {
                pixelSize,
                color
            }
        };

        if (id) {
            options.id = id;
        }

        return this.entities.add(options);
    }
}

/*  ModelManager
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
export class ModelManager {
    constructor(viewer) {
        this.viewer = viewer;
        this.hpRoll = new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(180), 0, 0);
    }

    build(cfg) {
        switch (cfg.type) {
            default: {
                this.createDefault(cfg);
            }
        }

        return this.option;
    }

    createDefault(cfg) {
        return this.option = {
            id: cfg.id,
            position: cfg.position,
            orientation: Cesium.Transforms.headingPitchRollQuaternion(cfg.position, this.hpRoll),
            model: {
                uri: cfg.url,
                minimumPixelSize: typeof cfg.minimumPixelSize === 'undefined' ? 0.1 : cfg.minimumPixelSize,
                maximumSize: typeof cfg.maximumSize === 'undefined' ? 128 : cfg.maximumSize,
                maximumScale: typeof cfg.maximumScale === 'undefined' ? 10 : cfg.maximumScale,
                show: typeof cfg.show === 'undefined' ? true : cfg.show,
                silhouetteColor: Cesium.Color.WHITE,
                color: typeof cfg.color === 'undefined' ? Cesium.Color.WHITE : cfg.color,
                debugWireframe: false,
                debugShowBoundingVolume: false,
                scale: 0.1,
                runAnimations: true
            }
        };
    }

    createAir(position) {
        return this.createDefault({ id: 'air', url: '/practice/cesium/example-01/models/Cesium_Air.glb', position });
    }

    createWoodTower(position) {
        return this.createDefault({ id: 'woodTower', url: '/practice/cesium/example-01/models/Wood_Tower.glb', position });
    }

    createCar(position, url) {
        return this.createDefault({ id: 'car', position, url });
    }
}

/*  FlyPath
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────*/
export class FlyPath {
    constructor(viewer, path) {
        this.init(viewer, path);
    }

    init(viewer, path) {
        this.viewer = viewer;
        this.clock = viewer.clock;
        this.path = path;
        this.camera = new Camera(viewer);
        this.entities = new Entities(viewer);
        this.speed = .5;
        this.interval = 120;
        this.height = 5000;
        this.positions = [];
        this.lnglatPositions = [];
        this.polyline = null;
        this.pickedFeature = null;
        this.modelManager = new ModelManager(viewer);
    }

    initFly(url, color, glowPower, width) {
        this.removeFly();
        this.startTime = new Cesium.JulianDate();
        this.stopTime = Cesium.JulianDate.addSeconds(this.startTime, (this.path.length - 1) * 120, new Cesium.JulianDate());
        this.clock.startTime = this.startTime.clone();
        this.clock.currentTime = this.startTime.clone();
        this.clock.stopTime = this.stopTime.clone();
        this.clock.multiplier = this.speed;
        this.clock.clockRange = Cesium.ClockRange.LOOP_STOP;
        this.run(url, color, glowPower, width);
        this.toView();
    }

    toView() {
        const [ point ] = this.path;
        const destination = Cesium.Cartesian3.fromDegrees(point.longitude, point.latitude, 2000000);
        this.camera.toView(destination);
    }

    run(url, color, glowPower, width) {
        const property = new Cesium.SampledPositionProperty();

        this.path.map((d) => {
            const time = Cesium.JulianDate.addSeconds(this.startTime, d.time, new Cesium.JulianDate());
            const position = new Cesium.Cartesian3.fromDegrees(d.longitude, d.latitude, d.height);
            property.addSample(time, position);
        });
        const entity = this.entities.createEntity();
        entity.name = '无人机';
        const start = this.startTime;
        const stop = this.stopTime;
        entity.availability = new Cesium.TimeIntervalCollection([
            new Cesium.TimeInterval({ start, stop })
        ]);
        entity.position = property;
        entity.orientation = new Cesium.VelocityOrientationProperty(property);
        entity.model = this.entities.getModel({ url });
        entity.path =this.entities.getPath(color, glowPower, width);
        this.entity =this.entities.add(entity);
    }

    addModel(url, position) {
        this.entities.add(this.modelManager.createCar(url, position));
    }

    flyBack() {
        this.speed = -.5;
        this.clock.multiplier = this.speed;
    }

    flyForward() {
        this.speed = .5;
        this.clock.multiplier = this.speed;
    }

    startFly() {
        this.clock.shouldAnimate = true;
    }

    pauseFly() {
        this.clock.shouldAnimate = false;
    }

    removeFly() {
        if (typeof this.scanEntity === 'undefined') {
            return;
        }

        this.viewer.trackedEntity = null;
        const start = Cesium.JulianDate.fromDate(new Date());
        this.clock.startTime = start.clone();
        const stop = Cesium.JulianDate.addSeconds(start, 300000000, new Cesium.JulianDate());
        this.clock.stopTime = stop.clone();
        this.entities.remove(this.entity);
        this.entities.remove(this.polyline);
        this.entities.remove(this.scanEntity);
        this.pauseFly();
        this.init(this.viewer);
    }

    aircraftView() {
        this.camera.aircraftView(this.entity);
    }
}
