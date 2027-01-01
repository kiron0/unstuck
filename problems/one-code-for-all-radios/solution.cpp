#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int quietest(const vector<int>& radios, int place) {
    if (place < 0) return 0;
    vector<int> on, off;
    for (int radio : radios) ((radio >> place) & 1 ? on : off).push_back(radio);
    if (on.empty() || off.empty()) return quietest(radios, place - 1);
    return (1 << place) + min(quietest(on, place - 1), quietest(off, place - 1));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> radios(n);
    for (int& radio : radios) cin >> radio;
    cout << quietest(radios, 29) << "\n";
}
