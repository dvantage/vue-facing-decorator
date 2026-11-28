
import { expect } from 'chai'
import 'mocha'
import { createApp, h, nextTick } from 'vue'
import { Component, Base, toNative } from '../../dist/esm'

const hotReloadRuntime = (globalThis as any).__VUE_HMR_RUNTIME__

function exportSfc(sfc: any, attachedOptions: [string, any][]) {
    const componentOptions = sfc.__vccOpts || sfc
    for (const [optionName, optionValue] of attachedOptions) {
        componentOptions[optionName] = optionValue
    }
    return componentOptions
}

function evaluateSfcModule(hmrId: string, text: string, exportsClass: boolean) {
    @Component
    class Widget extends Base {
    }
    const sfcMain: any = exportsClass ? Widget : toNative(Widget)
    sfcMain.__hmrId = hmrId
    hotReloadRuntime.createRecord(sfcMain.__hmrId, sfcMain)
    return exportSfc(sfcMain, [['render', () => h('div', text)]])
}

function mountInContainer(component: any) {
    const container = document.createElement('div')
    createApp({ render: () => h(component) }).mount(container)
    return container
}

describe('feature hot reload',
    () => {
        it('reloads a class exported without toNative', async () => {
            const container = mountInContainer(evaluateSfcModule('reload-class', 'initial', true))
            const updatedComponent = evaluateSfcModule('reload-class', 'updated', true)
            hotReloadRuntime.reload(updatedComponent.__hmrId, updatedComponent)
            await nextTick()
            expect(container.textContent).to.equal('updated')
        })
        it('rerenders a class exported without toNative', async () => {
            const container = mountInContainer(evaluateSfcModule('rerender-class', 'initial', true))
            const updatedComponent = evaluateSfcModule('rerender-class', 'updated', true)
            hotReloadRuntime.rerender(updatedComponent.__hmrId, updatedComponent.render)
            await nextTick()
            expect(container.textContent).to.equal('updated')
        })
        it('reloads a component exported through toNative', async () => {
            const container = mountInContainer(evaluateSfcModule('reload-native', 'initial', false))
            const updatedComponent = evaluateSfcModule('reload-native', 'updated', false)
            hotReloadRuntime.reload(updatedComponent.__hmrId, updatedComponent)
            await nextTick()
            expect(container.textContent).to.equal('updated')
        })
        it('keeps the hot reload id of a subclass apart from its parent', () => {
            @Component
            class Parent extends Base {
            }
            @Component
            class Child extends Parent {
            }
            const childClass: any = Child
            childClass.__hmrId = 'child-id'
            expect(childClass.__hmrId).to.equal('child-id')
            expect((toNative(Child) as any).__hmrId).to.equal('child-id')
            expect((toNative(Parent) as any).__hmrId).to.equal(undefined)
        })
    }
)
export default {}
