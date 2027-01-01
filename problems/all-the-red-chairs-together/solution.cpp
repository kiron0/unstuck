#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> chairs(n);
    int red = 0;
    for (int& chair : chairs) {
        cin >> chair;
        red += chair;
    }

    int inside = 0;
    for (int i = 0; i < red; i++) inside += chairs[i];
    int best = inside;
    for (int start = 0; start < n; start++) {
        inside += chairs[(start + red) % n] - chairs[start];
        best = max(best, inside);
    }
    cout << red - best << "\n";
}
