#include <algorithm>
#include <deque>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, drinks;
    long long extra;
    cin >> n >> m >> drinks >> extra;
    vector<long long> boxes(n), helpers(m);
    for (auto& box : boxes) cin >> box;
    for (auto& helper : helpers) cin >> helper;
    sort(boxes.begin(), boxes.end());
    sort(helpers.rbegin(), helpers.rend());

    auto possible = [&](int count) {
        deque<long long> able;
        int next = 0, left = drinks;
        for (int box = count - 1; box >= 0; box--) {
            while (next < count && helpers[next] + extra >= boxes[box]) able.push_back(helpers[next++]);
            if (able.empty()) return false;
            if (able.front() >= boxes[box]) {
                able.pop_front();
            } else {
                if (left-- == 0) return false;
                able.pop_back();
            }
        }
        return true;
    };

    int low = 0, high = min(n, m);
    while (low < high) {
        int middle = (low + high + 1) / 2;
        if (possible(middle)) low = middle;
        else high = middle - 1;
    }
    cout << low << "\n";
}
