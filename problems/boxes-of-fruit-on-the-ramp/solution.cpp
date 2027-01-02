#include <algorithm>
#include <iostream>
#include <queue>
#include <utility>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    queue<pair<long long, long long>> groups;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            long long weight, count;
            cin >> weight >> count;
            groups.push({weight, count});
            continue;
        }
        long long needed, total = 0;
        cin >> needed;
        while (needed > 0) {
            auto& [weight, count] = groups.front();
            long long taken = min(needed, count);
            total += taken * weight;
            count -= taken;
            needed -= taken;
            if (count == 0) groups.pop();
        }
        cout << total << "\n";
    }
}
