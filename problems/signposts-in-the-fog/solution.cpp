#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> arm(n), pointed(n), seen(n), order;
    for (int &next : arm) {
        cin >> next;
        pointed[--next]++;
    }
    for (int i = 0; i < n; i++) if (!pointed[i]) order.push_back(i);
    for (size_t i = 0; i < order.size(); i++) {
        int next = arm[order[i]];
        if (!--pointed[next]) order.push_back(next);
    }
    for (int i = 0; i < n; i++) {
        if (!pointed[i] || seen[i]) continue;
        int ring = 1;
        for (int at = arm[i]; at != i; at = arm[at]) ring++;
        for (int at = i; !seen[at]; at = arm[at]) seen[at] = ring;
    }
    for (auto place = order.rbegin(); place != order.rend(); place++) seen[*place] = seen[arm[*place]] + 1;
    for (int i = 0; i < n; i++) cout << seen[i] << (i + 1 < n ? ' ' : '\n');
}
