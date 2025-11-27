"use strict";
// class diagram is remain
Object.defineProperty(exports, "__esModule", { value: true });
// User Class (Roles)
class User {
    role;
    constructor(role) {
        this.role = role;
    }
}
// Concrete State: Draft
class DraftState {
    publish(script, user) {
        console.log("✅ Script moved to Moderation.");
        script.setState(new ModerationState());
    }
}
// Concrete State: Moderation
class ModerationState {
    publish(script, user) {
        if (user.role === "producer") {
            console.log("✅ Script Published!");
            script.setState(new PublishedState());
        }
        else {
            console.log("❌ Only a producer can publish the script.");
        }
    }
}
// Concrete State: Published
class PublishedState {
    publish(script, user) {
        console.log("✅ Script is already published.");
    }
}
// Context Class: Script
class Script {
    state;
    constructor() {
        this.state = new DraftState(); // Default starting state
    }
    setState(state) {
        this.state = state;
    }
    publish(user) {
        this.state.publish(this, user);
    }
    getStateName() {
        return this.state.constructor.name;
    }
}
// TESTING THE FLOW
const scriptwriter = new User("scriptwriter");
const actor = new User("actor");
const producer = new User("producer");
const movieScript = new Script();
console.log("Current State:", movieScript.getStateName());
movieScript.publish(scriptwriter); // Draft → Moderation
console.log("Current State:", movieScript.getStateName());
movieScript.publish(actor); // Actor cannot publish
console.log("Current State:", movieScript.getStateName());
movieScript.publish(producer); // Moderation → Published
console.log("Current State:", movieScript.getStateName());
movieScript.publish(producer); // Already published
