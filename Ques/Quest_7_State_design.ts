// class diagram is remain

// The State Design Pattern in TypeScript (or any language) is used when an object needs to change its behavior depending on its internal state — without using long if-else or switch statements.

// ------------------

// Without State Pattern

// ------------------

// class User {
//     constructor(public role: "admin" | "editor") {}
//   }

//   class Document {
//     private state = "draft";

//     publish(user: User): void {
//       switch (this.state) {
//         case "draft":
//           console.log("Document sent for moderation.");
//           this.state = "moderation";
//           break;

//         case "moderation":
//           if (user.role === "admin") {
//             console.log("Document published.");
//             this.state = "published";
//           } else {
//             console.log("Only admin can publish the document.");
//           }
//           break;

//         case "published":
//           console.log("Document is already published.");
//           break;
//       }
//     }
//   }

// ------------------
// ------------------

// ------------------

// with State pattern

// ------------------

// https://cdn-wl-assets.classplus.co/production/single/tlotqm/9840641f-70ed-4e05-bed8-5a6d3c75de11.pdf

// Purpose: It makes an object change its behavior automatically when its internal state changes — without using if-else or switch.

// State Interface
interface ScriptState {
  publish(script: Script, user: User): void;
}

// User Class (Roles)
class User {
  constructor(public role: "scriptwriter" | "actor" | "producer") {}
}

// Concrete State: Draft
class DraftState implements ScriptState {
  publish(script: Script, user: User): void {
    console.log("✅ Script moved to Moderation.");
    script.setState(new ModerationState());
  }
}

// Concrete State: Moderation
class ModerationState implements ScriptState {
  publish(script: Script, user: User): void {
    if (user.role === "producer") {
      console.log("✅ Script Published!");
      script.setState(new PublishedState());
    } else {
      console.log("❌ Only a producer can publish the script.");
    }
  }
}

// Concrete State: Published
class PublishedState implements ScriptState {
  publish(script: Script, user: User): void {
    console.log("✅ Script is already published.");
  }
}

// Context Class: Script
class Script {
  private state: ScriptState;

  constructor() {
    this.state = new DraftState(); // Default starting state
  }

  setState(state: ScriptState): void {
    this.state = state;
  }

  publish(user: User): void {
    this.state.publish(this, user);
  }

  getStateName(): string {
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
