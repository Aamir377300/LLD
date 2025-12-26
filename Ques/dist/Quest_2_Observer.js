"use strict";
// WObserver Design Pattern 
Object.defineProperty(exports, "__esModule", { value: true });
// ========================
// CONCRETE SUBJECT
// ========================
// WeatherStation maintains state (currentWeather) and list of observers
class WeatherStation {
    obserever_s = []; // here the observers is same due it has the 's' extra
    currentWeather = '';
    subscribe(observer) {
        this.obserever_s.push(observer);
    }
    unsubscribe(observer) {
        this.obserever_s = this.obserever_s.filter(o => o != observer);
    }
    notifyAllDevice() {
        this.obserever_s.forEach(o => o.update(this.currentWeather));
        // for(const o of this.obserever_s){
        //     o.update(this.currentWeather)
        // }
    }
    setWeather(newWeather) {
        this.currentWeather = newWeather;
        console.log(`[WeatherStation] says the weather is changed to ${newWeather}`);
    }
}
// ========================
// CONCRETE OBSERVERS
// ========================
// Each observer implements the update method to react to changes
class Smartphone {
    update(weather) {
        console.log(`[Smartphone] display the new weather ${weather}`);
    }
}
class Tablet {
    update(weather) {
        console.log(`[Tablet] Showing updated weather: ${weather}`);
    }
}
class Smartwatch {
    update(weather) {
        console.log(`[Smartwatch] Notifying user about: ${weather}`);
    }
}
const station = new WeatherStation();
const phone = new Smartphone();
const tab = new Tablet();
const watch = new Smartwatch();
station.subscribe(phone);
station.subscribe(tab);
station.subscribe(watch);
station.setWeather("sunny");
station.notifyAllDevice();
station.unsubscribe(watch);
station.setWeather("Rainy");
station.notifyAllDevice();
