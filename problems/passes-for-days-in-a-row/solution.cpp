#include <iostream>
#include <map>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    map<int, int> left;
    for (int i = 0; i < n; i++) {
        int day;
        cin >> day;
        left[day]++;
    }

    vector<int> begins;
    while (!left.empty()) {
        int day = left.begin()->first, guests = left.begin()->second;
        for (int next = day; next < day + k; next++) {
            auto place = left.find(next);
            if (place == left.end() || place->second < guests) {
                cout << "none\n";
                return 0;
            }
            place->second -= guests;
            if (place->second == 0) left.erase(place);
        }
        begins.insert(begins.end(), guests, day);
    }
    for (size_t i = 0; i < begins.size(); i++) cout << (i ? " " : "") << begins[i];
    cout << "\n";
}
