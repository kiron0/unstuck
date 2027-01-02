#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> days(n), answers(n), first, second;
    for (int day = 0; day < n; day++) {
        cin >> days[day];
        while (!second.empty() && days[second.back()] < days[day]) {
            answers[second.back()] = day - second.back();
            second.pop_back();
        }
        size_t start = first.size();
        while (start > 0 && days[first[start - 1]] < days[day]) start--;
        second.insert(second.end(), first.begin() + start, first.end());
        first.resize(start);
        first.push_back(day);
    }
    for (int day = 0; day < n; day++) cout << answers[day] << (day + 1 < n ? " " : "\n");
}
