#include "CMessages.h"
#include "plugin.h"

using namespace plugin;

class MyMod {
   public:
    MyMod() {
        // Runs once when the .asi is loaded into memory.
        // Keep this lightweight: read config files or attach event callbacks.

        Events::initRwEvent += [] {
            // Runs once RenderWare is ready.
            // Safe place to load textures (.txd) or graphics resources.
        };

        Events::gameProcessEvent += [] {
            // Runs on game ticks during active gameplay.
            if (KeyPressed(VK_F5)) {
                CMessages::AddMessageJumpQ("Payel Manna!", 1500, 0, false);
                CMessages::AddBigMessageQ("Payel Manna!", 1500, 0);
            }
        };
    }
};

// Instantiating at file scope triggers MyMod() when the ASI loads.
static MyMod gMyMod;
