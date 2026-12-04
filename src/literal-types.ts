// literal type
type Action = "Start" | "Stop" | "Pause";
const performAction = (action: Action) => {
    console.log(`Action performed: ${action}`);
}
performAction("Start");