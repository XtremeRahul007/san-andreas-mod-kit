cmake_minimum_required(VERSION 3.20)

cmake_policy(SET CMP0091 NEW)

project(MySanAndreasMod LANGUAGES CXX)

# PROJECT CONFIGURATION

set(CMAKE_EXPORT_COMPILE_COMMANDS ON)

set(CMAKE_CXX_STANDARD 23)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

set(CMAKE_MSVC_RUNTIME_LIBRARY
    "MultiThreaded$<$<CONFIG:Debug>:Debug>"
)

set(SDK_DIR
    "Path/To/The/plugin-sdk"
)

# COMPILER REQUIREMENTS

if(NOT CMAKE_CXX_COMPILER_ID STREQUAL "MSVC")
    message(FATAL_ERROR
        "This project requires the MSVC compiler."
    )
endif()

if(NOT CMAKE_SIZEOF_VOID_P EQUAL 4)
    message(FATAL_ERROR
        "MySanAndreasMod must be compiled for 32-bit x86."
    )
endif()

# TARGET

add_library(MySanAndreasMod SHARED
    src/main.cpp
)

set_target_properties(MySanAndreasMod PROPERTIES
    OUTPUT_NAME "MyMod"
    SUFFIX ".asi"
)

# GTA SA DEFINITIONS

target_compile_definitions(MySanAndreasMod PRIVATE
    GTASA
    PLUGIN_SGV_10US
    RW
)

# EXTERNAL PLUGIN SDK

set(SDK_INCLUDE_DIRS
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

# Project headers remain ordinary include directories.
target_include_directories(MySanAndreasMod PRIVATE
    "${CMAKE_CURRENT_SOURCE_DIR}/src"
)

# Explicitly mark plugin-sdk headers as external for MSVC.
foreach(SDK_INCLUDE_DIR IN LISTS SDK_INCLUDE_DIRS)
    target_compile_options(MySanAndreasMod PRIVATE
        "/external:I${SDK_INCLUDE_DIR}"
    )
endforeach()

# LINKING

target_link_directories(MySanAndreasMod PRIVATE
    "${SDK_DIR}/output/lib"
)

target_link_libraries(MySanAndreasMod PRIVATE
    "${SDK_DIR}/output/lib/plugin.lib"
)

# STRICT MSVC COMPILER CONFIGURATION

target_compile_options(MySanAndreasMod PRIVATE
    /W4
    /WX
    /permissive-
    /Zc:__cplusplus
    /Zc:preprocessor
    /sdl
    /analyze
    /analyze:external-
    /external:W0
    /diagnostics:caret
    /utf-8
)

# STRICT LINKER CONFIGURATION

target_link_options(MySanAndreasMod PRIVATE
    /WX
)
