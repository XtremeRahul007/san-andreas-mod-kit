cmake_minimum_required(VERSION 3.20)
project(MySanAndreasMod LANGUAGES CXX)

set(CMAKE_EXPORT_COMPILE_COMMANDS ON)
set(CMAKE_MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>")
set(CMAKE_CXX_STANDARD 23)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
set(SDK_DIR "Path/To/The/plugin-sdk")

# Build a shared library (DLL) and rename its extension to .asi
add_library(MySanAndreasMod SHARED src/main.cpp)
set_target_properties(MySanAndreasMod PROPERTIES
    OUTPUT_NAME "MyMod"
    SUFFIX ".asi"
    CXX_STANDARD 23
    CXX_STANDARD_REQUIRED ON
)

# Required preprocessor macros for GTA SA 1.0 US
target_compile_definitions(MySanAndreasMod PRIVATE
    GTASA
    PLUGIN_SGV_10US
    RW
)

# Include paths (headers)
target_include_directories(MySanAndreasMod PRIVATE
    "${SDK_DIR}"
    "${SDK_DIR}/shared"
    "${SDK_DIR}/shared/game"
    "${SDK_DIR}/plugin_sa/game_sa/rw"
    "${SDK_DIR}/plugin_sa/game_sa/enums"
    "${SDK_DIR}/plugin_sa/game_sa/meta"
    "${SDK_DIR}/plugin_sa/game_sa"
    "${SDK_DIR}/plugin_sa"
    "${SDK_DIR}/hooking"
    "${SDK_DIR}/injector"
    "${SDK_DIR}/safetyhook"
    "${SDK_DIR}/modutils"
)

# Library search path and static .lib archive
target_link_directories(MySanAndreasMod PRIVATE
    "${SDK_DIR}/output/lib"
)

target_link_libraries(MySanAndreasMod PRIVATE
    "${SDK_DIR}/output/lib/plugin.lib"
)
