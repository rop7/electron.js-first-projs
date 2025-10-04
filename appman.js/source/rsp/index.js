import rsp,  {

    Socket,
    Service,
    Setting

} from 'rsp.js';

export default function () {
    try { 
        return main();
    } catch (err) {
        console.error(err)
    }
}

function main () {



}


const appSocket = new Socket("rsp.appman"),
        appService = new Service("rsp.appman"),
            appSetting = new Setting('rsp.appman');

appSocket.bring();
appSetting.bring();
appService.bring();

appSocket.connect(socket => {
    socket.
        appService.join(appService, socket)
})

appService.join(`./service/AppsWatch.js`, () => {

})

appService.setup(appSetting);
appService.socket(appSocket);





appSetting("overset")
appSetting("general").get()
appService(() => {})
rsp.({ appService, appSocket, appSetting });

rsp.app(appSocket, () => {

})


export default bundle();