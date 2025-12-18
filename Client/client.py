import threading
import time
import requests

masterServerURL = "http://localhost:4400"
targetServerURL = ""

numberOfThreads = 20
threads = []

def getTargetServer():
    try:
        target = requests.get(masterServerURL).content
        print(f"Target Server URL: {target}")
        return target
    except Exception:
        print("Couldnt retrieve Target URL")
        exit()

def spamUrl(website, delay=5):
    print(threading.current_thread())
    while(True):
        try:
            response = requests.get(website)
            print(int(response.content.split(b' ')[2]))
        except Exception:
            print("Exception Thrown")
        time.sleep(delay)

def createThread(numberOfThreads, targetServer):
    for i in range(numberOfThreads):
        t = threading.Thread(target=spamUrl, args=(targetServer,), kwargs={"delay": 1})
        threads.append(t)
        
def startThreads():
    for t in threads:
        t.start()

def stopThreads():
    for t in threads:
        t.stop()
        print(f"{t} stopped")

targetServerURL = getTargetServer()

time.sleep(5)
createThread(numberOfThreads, targetServerURL)
startThreads()