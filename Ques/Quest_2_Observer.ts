// Observer Design Pattern 

// https://cdn-wl-assets.classplus.co/production/single/tlotqm/05413d46-d161-42d0-a20e-6b7a88421917.pdf

// https://www.geeksforgeeks.org/system-design/observer-pattern-set-1-introduction/

// observer -> jo subject ko dek raha hai wo change kr raha hai ya nahi  

// subject jis ki state change honi hai 


// ========================
// OBSERVER INTERFACE
// ========================
// Observers implement this interface and are notified of changes
interface Observer{
    update(weather: string): void
}

// SUBJECT INTERFACE
// ========================
// Subject keeps track of observers and notifies them of changes
interface Subject{
    subscribe(observer : Observer): void
    unsubscribe(observer: Observer): void
    notifyAllDevice(): void
}


// ========================
// CONCRETE SUBJECT
// ========================
// WeatherStation maintains state (currentWeather) and list of observers
class WeatherStation implements Subject{
    private obserever_s: Observer[] = [] // here the observers is same due it has the 's' extra
    private currentWeather: string = '' 

    subscribe(observer: Observer): void {
        this.obserever_s.push(observer)
    }

    unsubscribe(observer: Observer): void {
        this.obserever_s = this.obserever_s.filter(o => o !=observer)
    }

    notifyAllDevice(): void {
        for(const o of this.obserever_s){
            o.update(this.currentWeather)
        }
    }

    setWeather(newWeather : string): void{
        this.currentWeather = newWeather;
        console.log(`[WeatherStation] says the weather is changed to ${newWeather}`)   
    }
}

// ========================
// CONCRETE OBSERVERS
// ========================
// Each observer implements the update method to react to changes

class Smartphone implements Observer{
    update(weather: string): void {
        console.log(`[Smartphone] display the new weather ${weather}`)
    }
}

class Tablet implements Observer {
    update(weather: string): void {
      console.log(`[Tablet] Showing updated weather: ${weather}`);
    }
  }
  
class Smartwatch implements Observer {
    update(weather: string): void {
      console.log(`[Smartwatch] Notifying user about: ${weather}`);
    }
  }



const station= new WeatherStation()

const phone = new Smartphone()
const tab = new Tablet()
const watch = new Smartwatch()

station.subscribe(phone)
station.subscribe(tab)
station.subscribe(watch)

station.setWeather("sunny")

station.notifyAllDevice()

station.unsubscribe(watch)
station.setWeather("Rainy")
station.notifyAllDevice()