export function callComputeNumbers(a: number, b: number): Promise<number> {
    return new Promise((resolve, reject) => {
        const ws = new WebSocket("ws://localhost:8000/ws/add/");
    
        ws.onopen = () => {
            ws.send(
                JSON.stringify({
                    method: "compute_sum_numbers",
                    params: { a, b },
                })
            );
        };
    
        ws.onmessage = (event: MessageEvent) => {
            const data = JSON.parse(event.data);
    
            if (data.error) {
                reject(data.error);
            } else {
                resolve(data.result);
            }
    
            ws.close();
        };
    
        ws.onerror = () => {
            reject("WebSocket connection failed");
        };
    });
}
  