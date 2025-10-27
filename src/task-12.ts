
function sendDoneStatus(callback: (str: string) => void) :void {
  callback("done");
}

sendDoneStatus((message) => console.log(message));
