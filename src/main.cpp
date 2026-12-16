#include <CMessages.h>
#include <Events.h>
#include <Other.h>
#include <plugin.h>
#include <winuser.h>

using namespace plugin;

class Main {
   public:
    Main() noexcept {
        Events::gameProcessEvent += [this]() {
            if (KeyPressed(VK_F5)) {
                hello_world();
            }
        };
    }

   private:
    bool isMessageShown = false;

    void hello_world() {
        if (!isMessageShown) {
            CMessages::AddBigMessage("Hello World!~n~~w~RESPECT +", 5000,
                                     eMessageStyle::STYLE_MIDDLE);
            isMessageShown = true;
        }
    }
} g_main;
